#!/usr/bin/env python3
"""Check the export, optionally compare production, then notify IndexNow of verified changes.

python3 -B scripts/verify-release.py
python3 -B scripts/verify-release.py --live
python3 -B scripts/verify-release.py --live --notify --deployment-id DEPLOYMENT_ID
"""
import argparse
import datetime as dt
import hashlib
import json
import re
import subprocess
import sys
import tempfile
import urllib.robotparser
from concurrent.futures import ThreadPoolExecutor, as_completed
from email.parser import BytesHeaderParser
from html.parser import HTMLParser
from pathlib import Path
from types import SimpleNamespace
from urllib.parse import urljoin, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'out'
ORIGIN = 'https://dearpassengers.net'
GAME = '/play/cabin-crisis/'
FIRST = '2026-12-27'
UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'
LANGS = {'zh-cn': 'zh-CN', 'pt-br': 'pt-BR', 'my': 'my-MM',
         **{x: x for x in ('ar', 'tr', 'es', 'de', 'ru', 'cs', 'it', 'fr', 'ja', 'ko')}}
BLOCKED = re.compile(r'\b(noindex|none)\b', re.I)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def text(value):
    return ' '.join(value.split())


def stable(value):
    return json.dumps(value, sort_keys=True, ensure_ascii=False, separators=(',', ':')).encode()


class Guide(HTMLParser):
    """Ignore scripts, asset hashes, header navigation and footer chrome."""

    def __init__(self):
        super().__init__()
        self.canonicals, self.alternates = [], []
        self.titles, self.descriptions, self.copy, self.links, self.faqs = [], [], [], [], []
        self.lang = self.direction = ''
        self.noindex = self.in_title = self.main = False
        self.headings = self.mains = self.ignored = 0
        self.schema = None

    def handle_starttag(self, tag, attrs):
        a = {k: v or '' for k, v in attrs}
        if tag == 'script' and a.get('type') == 'application/ld+json':
            self.schema = []
        if tag in ('script', 'style', 'template', 'noscript'):
            self.ignored += 1
        if self.ignored:
            return
        if tag == 'html':
            self.lang, self.direction = a.get('lang'), a.get('dir', '')
        if tag == 'link':
            rel = a.get('rel', '').lower().split()
            if 'canonical' in rel:
                self.canonicals.append(a.get('href'))
            if 'alternate' in rel and a.get('hreflang'):
                self.alternates.append((a['hreflang'], a['href']))
        if tag == 'meta':
            name, content = a.get('name', '').lower(), a.get('content', '')
            if name == 'description':
                self.descriptions.append(text(content))
            if name in ('robots', 'googlebot', 'bingbot') and BLOCKED.search(content):
                self.noindex = True
        if tag == 'title':
            self.in_title = True
            self.titles.append('')
        if tag == 'main':
            self.mains += 1
            self.main = True
        if self.main and tag == 'h1':
            self.headings += 1
        if self.main and tag == 'a' and 'href' in a:
            self.links.append(a['href'])

    def handle_endtag(self, tag):
        if tag == 'script' and self.schema is not None:
            data = json.loads(''.join(self.schema))
            if isinstance(data, dict) and data.get('@type') == 'FAQPage':
                self.faqs.append(data.get('mainEntity'))
            self.schema = None
        if tag in ('script', 'style', 'template', 'noscript'):
            self.ignored -= 1
        if tag == 'title':
            self.in_title = False
        if tag == 'main':
            self.main = False

    def handle_data(self, data):
        if self.schema is not None:
            self.schema.append(data)
        if not self.ignored:
            if self.in_title:
                self.titles[-1] += data
            if self.main and data.strip():
                self.copy.append(data)


def snapshot(path, html):
    g = Guide()
    g.feed(html)
    g.close()
    lang = LANGS.get(path.split('/')[1], 'en')
    require(g.lang == lang and (lang != 'ar' or g.direction == 'rtl'), f'{path}: language or direction')
    require(g.canonicals == [ORIGIN + path], f'{path}: expected one self-canonical')
    require(g.noindex == (path == GAME), f'{path}: unexpected robots metadata')
    require(len(g.titles) == 1 and text(g.titles[0]) and len(g.descriptions) == 1
            and g.descriptions[0], f'{path}: title or description missing/duplicated')
    require(g.mains == g.headings == 1 and g.copy, f'{path}: expected one main, one h1 and readable copy')
    return {'title': text(g.titles[0]), 'description': g.descriptions[0], 'canonical': g.canonicals[0],
            'lang': lang, 'alternates': sorted(g.alternates), 'body': text(' '.join(g.copy)),
            'links': [urljoin(ORIGIN + path, link) for link in g.links], 'faq': g.faqs}


def compare(path, expected, actual):
    # Cloudflare may obscure mailto links and their visible email address.
    # Keep full original addresses in the local content fingerprint.
    if '/cdn-cgi/l/email-protection' in str(actual['links']) or '[email protected]' in actual['body']:
        def normalize(page):
            body = re.sub(r'[\w.+-]+@dearpassengers\.net|\[email\s+protected\]',
                          '<mail>', page['body'], flags=re.I)
            # Wrapping a plain address in an anchor splits the text before a period.
            return dict(page, body=body.replace('<mail> .', '<mail>.'),
                        links=[s for s in page['links'] if not s.startswith(
                            ('mailto:', ORIGIN + '/cdn-cgi/l/email-protection'))])
        expected, actual = normalize(expected), normalize(actual)
    fields = [key for key in expected if actual[key] != expected[key]]
    require(not fields, f'{path}: deployed content differs in {", ".join(fields)}')


def sitemap(xml):
    root = ElementTree.fromstring(xml)
    require(root.tag == '{http://www.sitemaps.org/schemas/sitemap/0.9}urlset', 'invalid sitemap')
    result = {}
    for entry in root:
        url = entry.findtext('{*}loc', '')
        require(url.startswith(ORIGIN + '/'), 'unexpected host in sitemap')
        path = url[len(ORIGIN):]
        require(re.fullmatch(r'/(?:[a-z0-9-]+/)*', path) and path not in result and path != GAME,
                f'noncanonical, excluded or repeated sitemap URL {path}')
        result[path] = dt.date.fromisoformat(entry.findtext('{*}lastmod', '')[:10]).isoformat()
    require(len(result) >= 183 and '/' in result, 'sitemap incomplete')
    return result


def check_robots(body, paths):
    robots = urllib.robotparser.RobotFileParser()
    robots.parse(body.splitlines())
    require(ORIGIN + '/sitemap.xml' in (robots.site_maps() or []), 'robots.txt missing sitemap')
    for bot in ('Googlebot', 'bingbot'):
        for path in paths:
            require(robots.can_fetch(bot, ORIGIN + path), f'robots.txt blocks {bot} on {path}')


def http(url, payload=None):
    """Use macOS's system CA store. No redirects, TLS bypasses or automatic POST retries."""
    cmd = ['curl', '-q', '-sS', '--compressed', '--include', '--suppress-connect-headers',
           '--connect-timeout', '10', '--max-time', '35', '--max-filesize', '8388608',
           '--proto', '=https', '--user-agent', UA]
    data = None
    if payload is not None:
        cmd.extend(['--header', 'Content-Type: application/json; charset=utf-8', '--data-binary', '@-'])
        data = stable(payload)
    else:
        cmd.extend(['--retry', '2', '--retry-max-time', '50'])
    response = subprocess.run(cmd + [url], input=data, capture_output=True, timeout=90)
    require(response.returncode == 0, f'curl error {response.returncode}')
    # Ignore informational headers, e.g. HTTP 103 Early Hints.
    body = response.stdout
    require(body.startswith(b'HTTP/'), 'missing HTTP status')
    while body.startswith(b'HTTP/'):
        header, sep, body = body.partition(b'\r\n\r\n')
        require(sep, 'missing HTTP header terminator')
        status, _, fields = header.partition(b'\r\n')
        code = int(status.split()[1])
        headers = BytesHeaderParser().parsebytes(fields)
    require(len(body) <= 8 * 1024 * 1024, 'body exceeds 8 MiB')
    return code, headers, body.decode('utf-8-sig')


def fetch(path, types):
    code, headers, body = http(ORIGIN + path)
    require(code == 200, f'{path}: HTTP {code}, expected 200 without redirects')
    require(headers.get_content_type() in types, f'{path}: unexpected MIME type {headers.get_content_type()}')
    if path.endswith('/') and path != GAME:
        require(not BLOCKED.search(','.join(headers.get_all('X-Robots-Tag', []))), f'{path}: X-Robots-Tag')
    return code, headers, body


def verify(live):
    paths = sitemap((OUT / 'sitemap.xml').read_text(encoding='utf-8'))
    exported = {'/' + p.relative_to(OUT).as_posix()[:-10] for p in OUT.rglob('index.html')}
    require(exported - {'/404/'} == set(paths) | {GAME}, 'export and sitemap route inventories differ')
    check_robots((OUT / 'robots.txt').read_text(encoding='utf-8'), paths)
    llms = (OUT / 'llms.txt').read_text(encoding='utf-8')
    require('Dear Passengers' in llms and ORIGIN in llms, 'llms.txt lacks project references')
    pages, cache = {}, {}
    for path in [*paths, GAME]:
        html = (OUT / path[1:] / 'index.html').read_text(encoding='utf-8')
        pages[path] = snapshot(path, html)
    for path, date in paths.items():
        page = pages[path]
        if date >= FIRST:
            require(re.search('2027|၂၀၂၇|٢٠٢٧', page['body']), f'{path}: missing new launch window')
        require('↗' not in page['body'], f'{path}: unsupported arrow')
        alternates = dict(page['alternates'])
        require(len(alternates) == len(page['alternates']) and alternates.get(page['lang']) == ORIGIN + path,
                f'{path}: duplicate hreflang or missing self alternate')
        for lang, href in alternates.items():
            target = href[len(ORIGIN):]
            require(href.startswith(ORIGIN + '/') and target in paths
                    and pages[target]['alternates'] == page['alternates']
                    and lang in (pages[target]['lang'], 'x-default'), f'{path}: invalid alternate {href}')
        for href in page['links']:
            if href.startswith(ORIGIN + '/'):
                target = urlsplit(href).path.rstrip('/') + '/'
                require(target in pages or (OUT / target[1:-1]).is_file(), f'{path}: missing link {href}')
    reviewed = sum(date >= FIRST for date in paths.values())
    print(f'Export verified: {len(paths)} canonical pages ({reviewed} reviewed since {FIRST}), '
          f'{GAME} noindex, sitemap, robots and llms.', flush=True)
    if live:
        require(sitemap(fetch('/sitemap.xml', ('application/xml', 'text/xml'))[2]) == paths,
                'production sitemap differs from export')
        robots = fetch('/robots.txt', ('text/plain',))
        check_robots(robots[2], paths)
        cache[ORIGIN + '/robots.txt'] = robots
        require(text(fetch('/llms.txt', ('text/plain', 'text/markdown'))[2]) == text(llms),
                'production llms.txt differs from export')
        with ThreadPoolExecutor(max_workers=6) as pool:
            jobs = {pool.submit(fetch, path, ('text/html',)): path for path in pages}
            errors = []
            for job in as_completed(jobs):
                path = jobs[job]
                try:
                    response = job.result()
                    compare(path, pages[path], snapshot(path, response[2]))
                    cache[ORIGIN + path] = response
                except (OSError, ValueError, subprocess.SubprocessError) as exc:
                    errors.append(f'{path} {exc}')
            require(not errors, 'Production validation failed:\n' + '\n'.join(errors))
        print(f'Production verified: {len(pages)} HTML pages and 3 discovery files.', flush=True)
    del pages[GAME]
    return paths, pages, cache


def changed_pages(indexnow, state_path, dates, pages):
    """Seed only unaffected pages on first run. Never invent an IndexNow receipt."""
    snapshots = {ORIGIN + path: stable(page) for path, page in pages.items()}
    hashes = {url: hashlib.sha256(data).hexdigest() for url, data in snapshots.items()}
    require(state_path.is_file(), 'restore .indexnow/state.json before sending')
    with indexnow.locked(state_path):
        state = indexnow.read(state_path)
        require(state.get('version') == 1 and state.get('origin') == ORIGIN and
                isinstance(state.get('urls'), dict) and isinstance(state.get('receipts'), list),
                'unrecognized IndexNow state')
        if 'unchanged_at_first_release' not in state:
            require(not state['urls'] and not state['receipts'], 'restore original notification baseline')
            initial = {ORIGIN + path for path, date in dates.items() if date == FIRST}
            require(len(initial) == 148 and len(dates) == 174 and
                    {ORIGIN + '/de/redaktionsrichtlinien/', ORIGIN + '/ar/editorial-policy/'} <= initial,
                    'first notification requires the 148 reviewed URLs dated ' + FIRST)
            state['unchanged_at_first_release'] = {u: h for u, h in hashes.items() if u not in initial}
            indexnow.atomic(state_path, state)
        baseline = state['unchanged_at_first_release']
        require(isinstance(baseline, dict) and len(baseline) == 26, 'invalid initial baseline')
        # Already reported pages use the submitter’s action-aware fingerprint so
        # reverting a later edit to its initial text is itself a change.
        changed = {}
        for url, digest in hashes.items():
            old = state['urls'].get(url)
            if old is None and baseline.get(url) == digest:
                continue
            fingerprint = hashlib.sha256(('upsert:' + digest).encode()).hexdigest()
            if old and old.get('status') == 'received' and old.get('fingerprint') == fingerprint:
                continue
            changed[url] = snapshots[url]
    return changed


def notify(args, dates, pages, cache):
    import indexnow
    config_path = ROOT / '.indexnow/config.json'
    state_path = ROOT / '.indexnow/state.json'
    config = indexnow.config(config_path)
    require(config['origin'] == ORIGIN, 'wrong IndexNow host')
    changed = changed_pages(indexnow, state_path, dates, pages)
    print(f'{len(changed)} changed pages eligible for IndexNow preflight.', flush=True)

    def checked_http(url, payload=None):
        if payload is not None:
            require(url == indexnow.ENDPOINT, 'unexpected notification endpoint')
            return http(url, payload)
        if url == ORIGIN + '/' + config['key'] + '.txt':
            return http(url)
        # These are the production GETs from this run. indexnow.preflight still
        # validates status, headers, canonical, robots and body on every row.
        require(url in cache, 'unverified production URL requested')
        return cache[url]

    cache_dir = ROOT / '.seo-cache'
    cache_dir.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='indexnow-', dir=cache_dir) as tmp:
        directory = Path(tmp)
        changes = {'scope': 'changes', 'pages': []}
        for n, (url, content) in enumerate(changed.items()):
            name = f'{n}.json'
            (directory / name).write_bytes(content)
            changes['pages'].append({'url': url, 'content_file': name})
        source = directory / 'changes.json'
        source.write_bytes(stable(changes))
        manifest = directory / 'manifest.json'
        indexnow.make_manifest(SimpleNamespace(changes=source, output=manifest,
                                              deployment_id=args.deployment_id, verified_production=True))
        return indexnow.submit(SimpleNamespace(config=config_path, state=state_path, manifest=manifest,
                                               deployment_id=args.deployment_id, send=True,
                                               retry_unconfirmed=args.retry_unconfirmed),
                               fetch=checked_http)


def production_id(commit):
    """Identify the live Pages release, even when GitHub and Pages use different branch names."""
    output = subprocess.check_output(
        ['wrangler', 'pages', 'deployment', 'list', '--project-name', 'dear-passengers',
         '--environment', 'production', '--json'], cwd=ROOT, timeout=60, text=True)
    deployments = json.loads(output)
    require(isinstance(deployments, list) and deployments, 'no production deployments returned')
    latest = deployments[0]
    source = latest.get('Source', '')
    require(latest.get('Environment') == 'Production' and latest.get('Branch') == 'main'
            and re.fullmatch(r'[0-9a-f]{7,40}', source) and commit.startswith(source),
            'latest production deployment does not match the release commit')
    deployment_id = latest.get('Id', '')
    require(re.fullmatch(r'[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}', deployment_id),
            'missing production deployment UUID')
    return deployment_id


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--live', action='store_true', help='also verify production against this export')
    parser.add_argument('--notify', action='store_true', help='submit verified production changes')
    parser.add_argument('--deployment-id', help='Wrangler production ID or auto to match HEAD')
    parser.add_argument('--retry-unconfirmed', action='store_true',
                        help='retry once after reviewing prior receipts and any Retry-After header')
    args = parser.parse_args()
    if args.notify and not (args.live and args.deployment_id and args.deployment_id.strip()):
        parser.error('--notify requires --live and --deployment-id')
    if args.retry_unconfirmed and not args.notify:
        parser.error('--retry-unconfirmed requires --notify')
    dates, pages, cache = verify(args.live)
    if args.notify:
        if args.deployment_id == 'auto':
            commit = subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip()
            args.deployment_id = production_id(commit)
        return notify(args, dates, pages, cache)
    return 0


if __name__ == '__main__':
    try:
        sys.exit(main())
    except (OSError, ValueError, KeyError, TypeError, ElementTree.ParseError,
            subprocess.SubprocessError) as error:
        sys.exit(f'Release verification stopped: {error}')
