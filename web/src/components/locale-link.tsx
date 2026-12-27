"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/site.config";

/** Both locales use the same path slugs. Normalize internal /en rewrites. */
export function LocaleLink({ locale, className }: { locale: Locale; className: string }) {
  const pathname = usePathname();
  const route = pathname.replace(/^\/(en|es)(?=\/|$)/, "") || "/";
  const target: Locale = locale === "en" ? "es" : "en";
  const href = target === "en" ? route : route === "/" ? "/es" : `/es${route}`;
  return <Link href={href} hrefLang={target} aria-label={target === "es" ? "Ver esta página en español" : "View this page in English"} className={className}>{target}</Link>;
}
