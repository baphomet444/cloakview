import { NextRequest, NextResponse } from "next/server";
import { siteConfig } from "@/site.config";

// Localización "as-needed": inglés (default) vive en la raíz sin prefijo,
// español vive bajo /es. Reescribimos internamente a /en o /es dentro de
// src/app/[locale] para que ambos compartan el mismo árbol de rutas.
// Las rutas públicas inglesas con /en redirigen a su URL canónica.

const PUBLIC_FILE = /\.(.*)$/;

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Keep the existing locale-prefixed social image URL; normalize public pages.
  if ((pathname === "/en" || pathname.startsWith("/en/")) && pathname !== "/en/opengraph-image") {
    const canonical = request.nextUrl.clone();
    canonical.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(canonical, 308);
  }

  const isSpanish = pathname === "/es" || pathname.startsWith("/es/");

  const locale = isSpanish ? "es" : siteConfig.defaultLocale;
  const rest = pathname.replace(/^\/(es|en)(?=\/|$)/, "") || "/";

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${rest}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};