import { i18n, type Locale } from "./i18n-config";

export const SITE_URL = "https://www.alejandropoveda.es";

/** URL pública de cada idioma (el idioma por defecto va sin prefijo). */
export const localeUrl = (locale: Locale) =>
  locale === i18n.defaultLocale ? SITE_URL : `${SITE_URL}/${locale}`;

export const ogLocale: Record<Locale, string> = {
  es: "es_ES",
  en: "en_US",
};
