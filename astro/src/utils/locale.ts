export function getLocale(pathname: string) {
  const locale = pathname.split("/")[1];

  if (locale === "de" || locale === "fr") {
    return locale;
  }

  return "en";
}
