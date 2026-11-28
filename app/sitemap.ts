import type { MetadataRoute } from "next";
import { SITE_URL, localeUrl } from "@/seo-config";
import { i18n } from "@/i18n-config";

/** Rutas del sitio, relativas a la raíz de cada idioma ("" es la home). */
const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/proyectos/accesibilidad", priority: 0.8 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap(({ path, priority }) => {
    const languages = Object.fromEntries(
      i18n.locales.map((locale) => [locale, `${localeUrl(locale)}${path}`]),
    );

    return i18n.locales.map((locale) => ({
      url: `${localeUrl(locale)}${path}`,
      lastModified: new Date(),
      alternates: {
        languages: { ...languages, "x-default": `${SITE_URL}${path}` },
      },
      changeFrequency: "monthly" as const,
      priority,
    }));
  });
}
