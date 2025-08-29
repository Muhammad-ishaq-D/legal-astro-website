import { locales, defaultLocale } from "locales";

export function onRequest(context, next) {
  context.locals.locales = locales;
  context.locals.defaultLocale = defaultLocale;

  // Define pages to hide - these will redirect to 404
  const hiddenPages = [
    '/pricing-2',
    '/homepage-2',
    '/products/ms-word-plugin'
  ];

  // Get the pathname without leading slash for easier comparison
  const pathname = context.url.pathname;

  // Check if current path should be hidden
  // Handle both root paths and localized paths
  const isHidden = hiddenPages.some(hiddenPage => {
    // Check exact match
    if (pathname === hiddenPage) return true;

    // Check localized versions (e.g., /uk/pricing-2, /de/products/ms-word-plugin)
    const localizedPattern = new RegExp(`^/[a-z]{2}${hiddenPage}$`);
    if (localizedPattern.test(pathname)) return true;

    return false;
  });

  if (isHidden) {
    // Redirect to localized 404 if we're in a locale, otherwise to root 404
    const pathParts = pathname.split('/');
    const firstPart = pathParts[1];
    const supportedLocales = locales.map(locale => locale.code).filter(code => code !== defaultLocale);

    if (supportedLocales.includes(firstPart)) {
      return context.redirect(`/${firstPart}/404`);
    } else {
      return context.redirect('/404');
    }
  }

  return next();
}
