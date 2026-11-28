import type { MetadataRoute } from "next";
import { SITE_URL, localeUrl } from "@/seo-config";
import { i18n } from "@/i18n-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    i18n.locales.map((locale) => [locale, localeUrl(locale)]),
  );

  return i18n.locales.map((locale) => ({
    url: localeUrl(locale),
    lastModified: new Date(),
    alternates: { languages: { ...languages, "x-default": SITE_URL } },
    changeFrequency: "monthly",
    priority: 1,
  }));
}
