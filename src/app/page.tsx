import {cookies, headers} from 'next/headers';
import {redirect} from 'next/navigation';

function pickLocaleFromAcceptLanguage(value: string | null) {
  if (!value) return 'en' as const;
  const v = value.toLowerCase();
  if (v.includes('fr')) return 'fr' as const;
  return 'en' as const;
}

export default function RootPage() {
  const cookieLocale = cookies().get('nexbuild-locale')?.value;
  const locale =
    cookieLocale === 'fr' || cookieLocale === 'en'
      ? cookieLocale
      : pickLocaleFromAcceptLanguage(headers().get('accept-language'));

  redirect(`/${locale}`);
}
