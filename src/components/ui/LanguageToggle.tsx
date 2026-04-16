'use client';

import {useEffect} from 'react';
import {useLocale} from 'next-intl';
import {usePathname, useRouter} from 'next/navigation';

const STORAGE_KEY = 'nexbuild-locale';

type Props = {
  className?: string;
};

export function LanguageToggle({className = ''}: Props) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== 'en' && stored !== 'fr') return;
      if (stored === locale) return;

      // Only auto-redirect away from the default locale.
      // If the user explicitly navigates to /fr, we should not force them back to /en.
      if (locale !== 'en') return;

      const nextPath = pathname.replace(/^\/(en|fr)(?=\/|$)/, `/${stored}`);
      router.replace(nextPath);
    } catch {
      // ignore
    }
  }, [locale, pathname, router]);

  const toggle = () => {
    const nextLocale = locale === 'en' ? 'fr' : 'en';
    const nextPath = pathname.replace(/^\/(en|fr)(?=\/|$)/, `/${nextLocale}`);

    router.push(nextPath);
    try {
      localStorage.setItem(STORAGE_KEY, nextLocale);
    } catch {
      // ignore
    }

    // Also persist on the server side (used for / → /{locale} redirect).
    try {
      document.cookie = `nexbuild-locale=${nextLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;
    } catch {
      // ignore
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      className={
        `text-[13px] font-medium bg-transparent border rounded-md px-3 py-1.5 transition-colors ${className}` +
        (className ? '' : ' text-text-primary border-border hover:border-accent')
      }
      aria-label={locale === 'en' ? 'Switch language to French' : 'Changer la langue en anglais'}
    >
      {locale === 'en' ? 'FR' : 'EN'}
    </button>
  );
}
