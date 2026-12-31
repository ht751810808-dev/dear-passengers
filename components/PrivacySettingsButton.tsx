'use client';

import { useEffect, useState } from 'react';

type TcfData = {
  gdprApplies?: boolean;
};

type GoogleFc = {
  callbackQueue: Array<Record<string, () => void>>;
  showRevocationMessage?: () => void;
};

declare global {
  interface Window {
    googlefc?: GoogleFc;
    __tcfapi?: (
      command: string,
      version: number,
      callback: (data: TcfData | undefined, success: boolean) => void,
    ) => void;
  }
}

export default function PrivacySettingsButton({
  locale = 'en',
  className = '',
}: {
  locale?: 'en' | 'zh-CN' | 'de' | 'ar' | 'tr' | 'pt-BR' | 'es' | 'my-MM' | 'ru' | 'cs' | 'it' | 'fr' | 'ja' | 'ko';
  className?: string;
}) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    const googlefc = window.googlefc || { callbackQueue: [] };
    window.googlefc = googlefc;
    googlefc.callbackQueue = googlefc.callbackQueue || [];
    googlefc.callbackQueue.push({
      CONSENT_API_READY: () => {
        if (!window.__tcfapi) {
          setAvailable(Boolean(window.googlefc?.showRevocationMessage));
          return;
        }

        window.__tcfapi('addEventListener', 0, (data, success) => {
          setAvailable(Boolean(success && data?.gdprApplies && window.googlefc?.showRevocationMessage));
        });
      },
    });
  }, []);

  if (!available) return null;

  return (
    <button
      className={className}
      type="button"
      onClick={() => window.googlefc?.showRevocationMessage?.()}
    >
      {locale === 'ja' ? 'プライバシーと Cookie の設定' : locale === 'ko' ? '개인정보 및 쿠키 설정' : locale === 'fr' ? 'Confidentialité et cookies' : locale === 'zh-CN' ? '隐私与 Cookie 设置' : locale === 'de' ? 'Datenschutz- und Cookie-Einstellungen' : locale === 'ar' ? 'إعدادات الخصوصية وملفات الارتباط' : locale === 'tr' ? 'Gizlilik ve çerez ayarları' : locale === 'pt-BR' ? 'Configurações de privacidade e cookies' : locale === 'es' ? 'Configuración de privacidad y cookies' : locale === 'my-MM' ? 'ကိုယ်ရေးလုံခြုံမှုနှင့် Cookie ဆက်တင်များ' : locale === 'ru' ? 'Настройки конфиденциальности и Cookie' : locale === 'cs' ? 'Nastavení soukromí a cookies' : locale === 'it' ? 'Impostazioni privacy e cookie' : 'Privacy and cookie settings'}
    </button>
  );
}
