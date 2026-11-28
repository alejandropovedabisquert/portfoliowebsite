import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { i18n } from "./i18n-config";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const defaultPrefix = `/${i18n.defaultLocale}`;

  // El idioma por defecto se sirve sin prefijo: /es/... -> /... (301/308 permanente para SEO)
  if (pathname === defaultPrefix || pathname.startsWith(`${defaultPrefix}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(defaultPrefix.length) || "/";
    return NextResponse.redirect(url, 308);
  }

  const hasLocale = i18n.locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  // Sin prefijo de idioma: se reescribe internamente al idioma por defecto
  if (!hasLocale) {
    const url = request.nextUrl.clone();
    url.pathname = `${defaultPrefix}${pathname}`;
    return NextResponse.rewrite(url);
  }
}

export const config = {
  // Ignora /api, assets de Next, ficheros SEO y estáticos de /public
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|pdf|txt|xml)$).*)",
  ],
};
