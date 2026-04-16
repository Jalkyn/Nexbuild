'use client';

import {useTranslations} from 'next-intl';

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer style={{background: '#05060a', borderTop: '1px solid rgba(28,35,54,0.8)'}}>
      {/* Gradient top line */}
      <div
        style={{
          height: '1px',
          background:
            'linear-gradient(90deg, transparent, rgba(76,120,255,0.5) 30%, rgba(124,92,252,0.4) 70%, transparent)'
        }}
      />

      <div className="mx-auto max-w-6xl px-6 py-10 flex items-center justify-between gap-6 flex-col sm:flex-row">
        {/* Logo */}
        <div
          className="font-heading text-sm tracking-[0.22em]"
          style={{
            background: 'linear-gradient(120deg, #e6ebff 0%, #7fa0ff 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          NEXBUILD
        </div>

        <div className="text-xs" style={{color: 'rgba(230,235,255,0.3)'}}>
          {t('tagline')}
        </div>

        {/* Dot glow */}
        <div className="nex-dot" />
      </div>
    </footer>
  );
}
