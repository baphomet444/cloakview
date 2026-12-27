import { Hero } from "@/components/hero";
import type { Metadata } from "next";
import Link from "next/link";
import { windowsDocs, windowsPath } from "@/content/windows";
import { getDictionary } from "@/lib/get-dictionary";
import { siteConfig, type Locale } from "@/site.config";
import { ogImages, ogLocale, twitterCard } from "@/lib/seo";
import { breadcrumbJsonLd, faqPageJsonLd } from "@/lib/schema-generator";
import { NewsletterForm } from "@/components/newsletter-form";

type Params = Promise<{ locale: Locale }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale } = await params;
  const doc = windowsDocs[locale];
  const { meta } = await getDictionary(locale);
  const path = windowsPath(locale);
  return {
    title: doc.title,
    description: doc.description,
    alternates: {
      canonical: path,
      languages: {
        en: windowsPath("en"),
        es: windowsPath("es"),
        "x-default": windowsPath("en"),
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

export default async function WindowsPage({ params }: { params: Params }) {
  const { locale } = await params;
  const doc = windowsDocs[locale];
  const url = `${siteConfig.url}${windowsPath(locale)}`;
  const dict = await getDictionary(locale);
  const home = locale === "en" ? "/" : "/es";

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: breadcrumbJsonLd([
            { name: locale === "en" ? "Home" : "Inicio", url: `${siteConfig.url}${home === "/" ? "" : home}` },
            { name: "Windows", url },
          ]),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqPageJsonLd([{ title: doc.h1, items: doc.faq }]) }}
      />
      <Hero locale={locale} dict={dict.home.hero} windows/>
      <article className="mx-auto max-w-5xl px-6 py-14">
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href={home} className="hover:text-accent">
                {locale === "en" ? "Home" : "Inicio"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-foreground">Windows</li>
          </ol>
        </nav>

        {doc.sections.map((section) => (
          <section key={section.title} className="mt-14">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              {section.title}
            </h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-muted">{section.body}</p>
          </section>
        ))}

        {/* Comparación Gratis vs Pro: el modelo de Mac hoy, previsto en paridad
            para Windows. La transcripción en vivo es Gratis; lo Pro es Screen,
            la traducción en vivo, Notes, el micrófono propio, los diagramas,
            History con búsqueda y el soporte prioritario. */}
        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {doc.plans.heading}
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">{doc.plans.intro}</p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-border p-6">
              <h3 className="font-display text-xl font-semibold text-foreground">{doc.plans.free.name}</h3>
              <p className="mt-1 text-lg font-medium text-foreground">{doc.plans.free.price}</p>
              <ul className="mt-5 space-y-3">
                {doc.plans.free.features.map((feature) => (
                  <li key={feature} className="flex gap-2 leading-relaxed text-muted">
                    <span aria-hidden="true" className="text-foreground">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-2xl border-2 border-accent p-6">
              <h3 className="font-display text-xl font-semibold text-foreground">{doc.plans.pro.name}</h3>
              <p className="mt-1 text-lg font-medium text-foreground">{doc.plans.pro.price}</p>
              <p className="mt-4 font-medium text-foreground">{doc.plans.pro.tagline}</p>
              <ul className="mt-3 space-y-3">
                {doc.plans.pro.features.map((feature) => (
                  <li key={feature} className="flex gap-2 leading-relaxed text-muted">
                    <span aria-hidden="true" className="text-accent">✓</span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted">{doc.plans.note}</p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
            {doc.faqHeading}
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
      </article>

      {/* La lista de espera es el punto de esta página: el formulario se muestra
          siempre y, si el proveedor no estuviera conectado, el propio formulario
          lo dice (503) en vez de fingir un alta. */}
      <div id="windows-beta"><NewsletterForm dict={doc.form} locale={locale} source="windows" list="windows" /></div>
    </>
  );
}
