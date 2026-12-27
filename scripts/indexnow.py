#!/usr/bin/env python3
"""IndexNow delta submitter. Python 3.9+, stdlib; macOS/Linux. See indexnow.md."""
import argparse
import contextlib
import datetime as dt
import fcntl
import hashlib
import json
import os
from pathlib import Path
import re
import secrets
import sys
import tempfile
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser
from html.parser import HTMLParser

ENDPOINT = 'https://api.indexnow.org/indexnow'
MAX_BATCH = 10000


def now():
    return dt.datetime.now(dt.timezone.utc).isoformat()


def read(path):
    return json.loads(Path(path).read_text(encoding='utf-8'))


def atomic(path, value):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    fd, tmp = tempfile.mkstemp(dir=path.parent)
    try:
        with os.fdopen(fd, 'w', encoding='utf-8') as out:
            json.dump(value, out, ensure_ascii=False, indent=2)
            out.write('\n')
            out.flush()
            os.fsync(out.fileno())
        os.replace(tmp, path)
    finally:
        if os.path.exists(tmp):
            os.unlink(tmp)


def validate_origin(origin):
    p = urllib.parse.urlsplit(origin)
    if (p.scheme != 'https' or not p.hostname or p.username or p.password
            or p.port or p.path or p.query or p.fragment or p.netloc != p.hostname):
        raise ValueError('origin must be a lowercase HTTPS origin without trailing slash, port or path')
    return origin


def config(path):
    c = read(path)
    validate_origin(c['origin'])
    if c.get('version') != 1 or not re.fullmatch(r'[a-zA-Z0-9-]{8,128}', c['key']):
        raise ValueError('invalid configuration version/key')
    return c


def init(args):
    validate_origin(args.origin)
    cp, sp = Path(args.config), Path(args.state)
    if cp.exists() or sp.exists():
        raise ValueError('config/state already exists; reuse it, never reset deduplication history')
    key = Path(args.key_file).read_text().strip() if args.key_file else secrets.token_hex(16)
    if not re.fullmatch(r'[a-zA-Z0-9-]{8,128}', key):
        raise ValueError('invalid IndexNow key')
    public = Path(args.public_dir)
    if not public.is_dir():
        raise ValueError('public directory must already exist; select the actual static-assets directory')
    kp = public / (key + '.txt')
    if kp.exists() and kp.read_text().strip() != key:
        raise ValueError('existing key file has unexpected content')
    kp.write_text(key + '\n', encoding='utf-8')
    atomic(cp, {'version': 1, 'origin': args.origin, 'key': key})
    atomic(sp, {'version': 1, 'origin': args.origin, 'urls': {}, 'receipts': []})
    print('Initialized local configuration, state and key file. Deploy key file before submitting.')


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def http(url, payload=None):
    data = None if payload is None else json.dumps(payload).encode('utf-8')
    req = urllib.request.Request(url, data=data, headers={
        'User-Agent': 'Tyler-IndexNow-Check/1.0',
        'Content-Type': 'application/json; charset=utf-8' if data else 'text/plain'})
    try:
        response = urllib.request.build_opener(NoRedirect).open(req, timeout=30)
    except urllib.error.HTTPError as error:
        response = error
    with response:
        body = response.read(8 * 1024 * 1024 + 1)
        if len(body) > 8 * 1024 * 1024:
            raise ValueError('response exceeds 8 MiB inspection limit')
        return response.code, response.headers, body.decode('utf-8', errors='replace')


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.canonicals = []
        self.blocked = False
        self.title = False
        self.in_title = False
        self.in_body = False
        self.ignore = 0
        self.body = False

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'link' and 'canonical' in a.get('rel', '').lower().split():
            self.canonicals.append(a.get('href', ''))
        if tag == 'meta' and a.get('name', '').lower() in ('robots', 'bingbot'):
            if re.search(r'\b(noindex|none)\b', a.get('content', ''), re.I):
                self.blocked = True
        if tag == 'title':
            self.in_title = True
        if tag == 'body':
            self.in_body = True
        if tag in ('script', 'style', 'template'):
            self.ignore += 1

    def handle_endtag(self, tag):
        if tag == 'title':
            self.in_title = False
        if tag == 'body':
            self.in_body = False
        if tag in ('script', 'style', 'template'):
            self.ignore = max(0, self.ignore - 1)

    def handle_data(self, data):
        if data.strip() and not self.ignore:
            self.title |= self.in_title
            self.body |= self.in_body


def changes(path, c, deployment):
    m = read(path)
    if m.get('deployment_id') != deployment or m.get('environment') != 'production':
        raise ValueError('manifest must match this verified production deployment')
    if m.get('scope') != 'changes' or m.get('verified') is not True:
        raise ValueError('require verified change manifest, not a full-site sitemap')
    if not isinstance(m.get('pages'), list):
        raise ValueError('pages must be an array')
    result = {}
    for entry in m['pages']:
        url = entry['url']
        p = urllib.parse.urlsplit(url)
        if (p.scheme + '://' + p.netloc != c['origin'] or not p.path
                or p.fragment or p.query or any(ch.isspace() for ch in url)):
            raise ValueError('URL must be a canonical URL on the configured origin, without query/fragment')
        action = entry.get('action', 'upsert')
        if action not in ('upsert', 'delete'):
            raise ValueError('action must be upsert or delete; handle redirects separately')
        content_hash = entry.get('content_hash', '')
        if not re.fullmatch('[a-f0-9]{64}', content_hash):
            raise ValueError('content_hash must be a stable SHA-256 of page content or deletion evidence')
        fingerprint = hashlib.sha256((action + ':' + content_hash).encode()).hexdigest()
        row = {'url': url, 'action': action, 'fingerprint': fingerprint}
        if url in result and result[url] != row:
            raise ValueError('conflicting duplicate URL in manifest')
        result[url] = row
    return list(result.values())


def preflight(c, rows, fetch=http):
    origin, key = c['origin'], c['key']
    status, _, body = fetch(origin + '/' + key + '.txt')
    if status != 200 or body.strip() != key:
        raise ValueError('online root key file not verified')
    status, _, body = fetch(origin + '/robots.txt')
    if status not in (200, 404, 410):
        raise ValueError('robots.txt unavailable/redirected; inspect before submitting')
    robots = urllib.robotparser.RobotFileParser()
    robots.parse(body.splitlines() if status == 200 else [])
    for row in rows:
        status, headers, body = fetch(row['url'])
        if row['action'] == 'delete':
            if status not in (404, 410):
                raise ValueError('deletion URL does not return 404/410: ' + row['url'])
            continue
        if status != 200 or 'text/html' not in headers.get('Content-Type', '').lower():
            raise ValueError('page must return HTML 200 without redirect: ' + row['url'])
        page = Page()
        page.feed(body)
        canonical = [urllib.parse.urljoin(row['url'], x) for x in page.canonicals]
        robot_headers = ','.join(headers.get_all('X-Robots-Tag', []) if hasattr(headers, 'get_all')
                                 else [headers.get('X-Robots-Tag', '')])
        if (canonical != [row['url']] or page.blocked or not page.title or not page.body
                or re.search(r'\b(noindex|none)\b', robot_headers, re.I)
                or not robots.can_fetch('bingbot', row['url'])):
            raise ValueError('canonical/robots/title/body check failed: ' + row['url'])


@contextlib.contextmanager
def locked(path):
    with open(str(path) + '.lock', 'a') as lock:
        fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        yield


def submit(args, fetch=http):
    c = config(args.config)
    sp = Path(args.state)
    if not sp.is_file():
        raise ValueError('state missing: restore project history; do not recreate an empty state')
    with locked(sp):
        state = read(sp)
        if (state.get('origin') != c['origin'] or state.get('version') != 1
                or not isinstance(state.get('urls'), dict) or not isinstance(state.get('receipts'), list)):
            raise ValueError('invalid state or origin mismatch')
        rows = changes(args.manifest, c, args.deployment_id)
        pending, blocked, skipped = [], [], 0
        included = {row['url'] for row in rows}
        unresolved_omitted = [url for url, entry in state['urls'].items()
                              if entry.get('status') != 'received' and url not in included]
        for row in rows:
            old = state['urls'].get(row['url'], {})
            same = old.get('fingerprint') == row['fingerprint']
            if same and old.get('status') == 'received':
                skipped += 1
            elif old.get('status') in ('inflight', 'unknown', 'pending_key', 'failed') and not args.retry_unconfirmed:
                blocked.append(row['url'])
            else:
                pending.append(row)
        print(json.dumps({'mode': 'submit' if args.send else 'dry-run',
                          'candidates': [r['url'] for r in pending],
                          'unchanged_received': skipped, 'needs_review': blocked,
                          'unresolved_not_in_manifest': unresolved_omitted}, ensure_ascii=False))
        if blocked or unresolved_omitted:
            return 2
        if not pending or not args.send:
            return 0
        # All eligible URLs are checked before any external write.
        preflight(c, pending, fetch)
        for start in range(0, len(pending), MAX_BATCH):
            batch = pending[start:start + MAX_BATCH]
            receipt = {'deployment_id': args.deployment_id, 'time': now(), 'endpoint': ENDPOINT,
                       'urls': [r['url'] for r in batch], 'status': 'inflight',
                       'fingerprints': {r['url']: r['fingerprint'] for r in batch}}
            for row in batch:
                state['urls'][row['url']] = dict(row, status='inflight', deployment_id=args.deployment_id)
            state['receipts'].append(receipt)
            atomic(sp, state)  # Crash after transmission must not silently cause duplicate POSTs.
            try:
                code, headers, _ = fetch(ENDPOINT, {'host': urllib.parse.urlsplit(c['origin']).hostname,
                    'key': c['key'], 'keyLocation': c['origin'] + '/' + c['key'] + '.txt',
                    'urlList': receipt['urls']})
                status = 'received' if code == 200 else 'pending_key' if code == 202 else 'failed'
                receipt.update(http_status=code, status=status, retry_after=headers.get('Retry-After'))
            except Exception as error:
                status = 'unknown'
                receipt.update(status=status, error_type=type(error).__name__)
            for row in batch:
                state['urls'][row['url']]['status'] = status
            atomic(sp, state)
            print(json.dumps({'batch_count': len(batch), 'status': status,
                              'http_status': receipt.get('http_status')}, ensure_ascii=False))
            if status != 'received':
                return 2  # No loop retries; later batches remain unsent.
        return 0


def make_manifest(args):
    source_path = Path(args.changes)
    source = read(source_path)
    if source.get('scope') != 'changes' or not isinstance(source.get('pages'), list):
        raise ValueError('changes input must explicitly contain scope=changes and pages array')
    rows = []
    for entry in source['pages']:
        action = entry.get('action', 'upsert')
        if action == 'upsert':
            # Resolve relative to the change list, not the invoking shell directory.
            content = (source_path.parent / entry['content_file']).read_bytes()
            if not content.strip():
                raise ValueError('empty content_file')
        elif action == 'delete':
            content = ('deleted:' + entry['url']).encode()
        else:
            raise ValueError('unsupported action')
        rows.append({'url': entry['url'], 'action': action,
                     'content_hash': hashlib.sha256(content).hexdigest()})
    manifest = {'scope': 'changes', 'environment': 'production', 'verified': True,
                'deployment_id': args.deployment_id, 'pages': rows}
    atomic(args.output, manifest)
    print('Wrote verified production change manifest: ' + str(args.output))


def main():
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest='command', required=True)
    i = sub.add_parser('init', help='local setup only; does not deploy or submit')
    i.add_argument('--origin', required=True)
    i.add_argument('--public-dir', required=True)
    i.add_argument('--key-file', help='reuse existing IndexNow key; never pass a Bing account API key')
    s = sub.add_parser('submit', help='dry-run by default; --send after production verification')
    s.add_argument('--manifest', required=True)
    s.add_argument('--deployment-id', required=True)
    s.add_argument('--send', action='store_true')
    s.add_argument('--retry-unconfirmed', action='store_true', help='only after reviewing prior receipt and correcting cause')
    m = sub.add_parser('manifest', help='hash explicit page changes after production verification')
    m.add_argument('--changes', required=True)
    m.add_argument('--deployment-id', required=True)
    m.add_argument('--verified-production', action='store_true', required=True)
    m.add_argument('--output', required=True)
    for parser in (i, s):
        parser.add_argument('--config', default='.indexnow/config.json')
        parser.add_argument('--state', default='.indexnow/state.json')
    args = p.parse_args()
    try:
        if args.command == 'init':
            init(args)
            return 0
        if args.command == 'manifest':
            make_manifest(args)
            return 0
        return submit(args)
    except (OSError, ValueError, KeyError, TypeError) as error:
        print('IndexNow stopped: ' + str(error), file=sys.stderr)
        return 2


if __name__ == '__main__':
    sys.exit(main())
