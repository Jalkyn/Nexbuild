import type {Metadata} from 'next';
import {notFound} from 'next/navigation';
import {NextIntlClientProvider} from 'next-intl';
import {Navbar} from '@/components/Navbar';
import {Footer} from '@/components/Footer';

const locales = ['en', 'fr'] as const;

type Props = {
  children: React.ReactNode;
  params: {locale: string};
};

export function generateMetadata({params}: Omit<Props, 'children'>): Metadata {
  const {locale} = params;

  return {
    title:
      locale === 'fr'
        ? 'Nexbuild — Ingénierie IA, Robotique & Web'
        : 'Nexbuild — AI, Robotics & Web Engineering',
    description:
      locale === 'fr'
        ? "Nexbuild est un collectif d'ingénieurs spécialisés en IA, Machine Learning, Robotique et Développement Full-Stack. Basé à Ben Guerir, Maroc."
        : 'Nexbuild is an engineering collective specializing in AI, Machine Learning, Robotics, and Full-Stack Development. Based in Ben Guerir, Morocco.',
    keywords: [
      'AI',
      'Machine Learning',
      'Robotics',
      'Web Development',
      'Morocco',
      'EMINES',
      'UM6P',
      'Nexbuild'
    ]
  };
}

export default async function LocaleLayout({children, params}: Props) {
  const {locale} = params;
  if (!locales.includes(locale as (typeof locales)[number])) notFound();

  const messages = (await import(`../../../messages/${locale}.json`)).default;

  return (
    <NextIntlClientProvider messages={messages} locale={locale}>
      <div className="min-h-screen bg-background text-text-primary relative">
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 nex-ambient" />
        <Navbar />
        {children}
        <Footer />
      </div>
    </NextIntlClientProvider>
  );
}
