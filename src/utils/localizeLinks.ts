export default function localizedlocalizedLinks(
  links: any,
  currentLocale: string,
  getAbsoluteLocaleUrl: typeof import("astro:i18n").getAbsoluteLocaleUrl
): any {
  const localizedLinks = structuredClone(links);

  Object.keys(localizedLinks).forEach((key) => {
    if (typeof localizedLinks[key] === "object") {
      Object.keys(localizedLinks[key]).forEach((subKey) => {
        localizedLinks[key][subKey] = getAbsoluteLocaleUrl(
          currentLocale,
          localizedLinks[key][subKey]
        );
      });
    } else {
      localizedLinks[key] = getAbsoluteLocaleUrl(
        currentLocale,
        localizedLinks[key]
      );
    }
  });

  return localizedLinks;
}
