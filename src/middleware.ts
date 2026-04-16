import createMiddleware from 'next-intl/middleware';

export default createMiddleware({
  locales: ['en', 'fr'],
  defaultLocale: 'en'
});

export const config = {
  // Exclude API routes from locale handling.
  matcher: ['/((?!_next|api|.*\\..*).*)']
};
