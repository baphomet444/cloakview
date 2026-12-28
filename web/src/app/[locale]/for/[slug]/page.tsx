import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  isPlatformSlug,
  platformDocs,
  platformPath,
  platformSlugs,
} from "@/content/platforms";
import { getDictionary } from "@/lib/get-dictionary";
import { siteConfig, type Locale } from "@/site.config";
import { ogImages, ogLocale, twitterCard } from "@/lib/seo";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/schema-generator";

type Params = Promise<{ locale: Locale; slug: string }>;

export function generateStaticParams() {
  return platformSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isPlatformSlug(slug)) return {};
  const doc = platformDocs[locale][slug];
  const { meta } = await getDictionary(locale);
  const path = platformPath(locale, slug);
  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical: path,
      languages: {
        en: platformPath("en", slug),
        es: platformPath("es", slug),
        "x-default": platformPath("en", slug),
      },
    },
    openGraph: {
      type: "website",
      title: doc.title,
      description: doc.description,
      url: `${siteConfig.url}${path}`,
      locale: ogLocale(locale),
      alternateLocale: [ogLocale(locale === "en" ? "es" : "en")],
      images: ogImages(locale, meta.ogAlt),
    },
    twitter: { ...twitterCard(locale, meta.ogAlt), title: doc.title, description: doc.description },
  };
}

export default async function PlatformPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isPlatformSlug(slug)) notFound();
  const doc = platformDocs[locale][slug];
  const url = `${siteConfig.url}${platformPath(locale, slug)}`;
  const others = platformSlugs.filter((s) => s !== slug);
  const home = locale === "en" ? "/" : "/es";
  const dl = locale === "en" ? "/download" : "/es/download";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: breadcrumbJsonLd([
            { name: locale === "en" ? "Home" : "Inicio", url: `${siteConfig.url}${home === "/" ? "" : home}` },
            { name: doc.h1, url },
          ]),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqPageJsonLd([{ title: doc.h1, items: doc.faq }]) }}
      />
      <article className="mx-auto max-w-5xl px-6 py-14">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={home} className="hover:text-accent">
                {locale === "en" ? "Home" : "Inicio"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">{doc.name}</li>
          </ol>
        </nav>

        <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {doc.h1}
        </h1>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-muted">{doc.standfirst}</p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href={dl}
            className="inline-flex items-center rounded-full bg-accent px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            {locale === "en" ? "Download free for Mac" : "Descargar gratis para Mac"}
          </Link>
          <Link
            href={locale === "en" ? "/pricing" : "/es/pricing"}
            className="inline-flex items-center rounded-full border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:text-accent"
          >
            {locale === "en" ? "See pricing" : "Ver precios"}
          </Link>
        </div>

        {doc.sections.map((section) => (
          <section key={section.title} className="mt-14">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              {section.title}
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{section.body}</p>
          </section>
        ))}

        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {locale === "en" ? "Get started in three steps" : "Empieza en tres pasos"}
          </h2>
          <ol className="mt-4 max-w-3xl list-decimal space-y-3 pl-6 leading-relaxed text-muted">
            {doc.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {locale === "en" ? "Questions" : "Preguntas"}
          </h2>
          <div className="mt-4 max-w-3xl space-y-6">
            {doc.faq.map((item) => (
              <div key={item.q}>
                <h3 className="font-semibold text-foreground">{item.q}</h3>
                <p className="mt-2 leading-relaxed text-muted">{item.a}</p>
              </div>
            ))}
          </div>
        </section>

        <nav aria-label={locale === "en" ? "More CloakView pages" : "Más páginas de CloakView"} className="mt-14 border-t border-border pt-8 text-sm text-muted">
          <p className="mb-3">{locale === "en" ? "Explore CloakView for:" : "Explora CloakView para:"}</p>
          <ul className="flex flex-wrap gap-4">
            {others.map((other) => (
              <li key={other}>
                <Link href={platformPath(locale, other)} className="hover:text-accent">
                  {platformDocs[locale][other].name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={locale === "en" ? "/windows" : "/es/windows"} className="hover:text-accent">
                {locale === "en" ? "CloakView for Windows (waitlist)" : "CloakView para Windows (lista de espera)"}
              </Link>
            </li>
            <li>
              <Link href={locale === "en" ? "/vs" : "/es/vs"} className="hover:text-accent">
                {locale === "en" ? "Compare CloakView" : "Comparar CloakView"}
              </Link>
            </li>
          </ul>
        </nav>
      </article>
    </>
  );
}
