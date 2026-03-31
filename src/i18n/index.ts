import { defaultLocale, locales, translations, type Locale } from "./translations";

export { defaultLocale, locales, type Locale };

export function getLocaleFromUrl(url: URL): Locale {
  const pathLocale = url.pathname.split("/").filter(Boolean)[0];

  if (pathLocale && locales.includes(pathLocale as Locale)) {
    return pathLocale as Locale;
  }

  const lang = url.searchParams.get("lang");

  if (lang && locales.includes(lang as Locale)) {
    return lang as Locale;
  }

  return defaultLocale;
}

export function getTranslations(locale: Locale) {
  return translations[locale] ?? translations[defaultLocale];
}

export function getLocalizedPath(locale: Locale): string {
  if (locale === defaultLocale) {
    return "/";
  }

  return `/${locale}`;
}
