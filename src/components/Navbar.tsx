'use client';

import Link from 'next/link';
import {useEffect, useState} from 'react';
import {useLocale, useTranslations} from 'next-intl';
import {LanguageToggle} from '@/components/ui/LanguageToggle';

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      style={{
        background: scrolled
          ? 'rgba(7, 8, 13, 0.82)'
          : 'rgba(7, 8, 13, 0.4)',
        borderBottom: scrolled
          ? '1px solid rgba(28, 35, 54, 0.85)'
          : '1px solid rgba(28, 35, 54, 0.4)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
        transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
        boxShadow: scrolled ? '0 1px 32px rgba(0,0,0,0.5)' : 'none'
      }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div className="mx-auto max-w-6xl px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          href={`/${locale}`}
          className="font-heading text-sm tracking-[0.22em] text-white/90 hover:text-white transition-colors"
        >
          <span
            style={{
              background: 'linear-gradient(120deg, #e6ebff 0%, #7fa0ff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}
          >
            NEXBUILD
          </span>
        </Link>

        {/* Nav links */}
        <nav className="hidden md:flex items-center gap-7">
          {([
            {href: '#services', label: t('services')},
            {href: '#projects', label: t('projects')},
            {href: '#team',     label: t('team')},
            {href: '#contact',  label: t('contact')}
          ] as const).map(({href, label}) => (
            <a key={href} href={href} className="nex-nav-link">
              {label}
            </a>
          ))}
        </nav>

        {/* Right */}
        <div className="flex items-center gap-3">
          <LanguageToggle
            className="text-white/60 border-white/12 hover:border-accent hover:text-white/90 transition-colors"
          />
          <a href="#contact" className="nex-btn-primary hidden sm:inline-flex">
            {t('cta')}
          </a>
        </div>
      </div>
    </header>
  );
}
