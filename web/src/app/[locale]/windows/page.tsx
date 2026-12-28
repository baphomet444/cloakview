import { MeetingSandbox } from "@/components/meeting-sandbox";
import { ProductTour } from "@/components/product-tour";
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
    title: { absolute: doc.title },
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
      siteName: meta.siteName,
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
      <MeetingSandbox locale={locale} windows />
      <ProductTour locale={locale} windows />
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

        <section>
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">{doc.h1}</h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-muted">{doc.standfirst}</p>
        </section>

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
        <section className="cv-plans cv-windows-plans mt-14">
          <span className="cv-label">CloakView · Windows</span>
          <h2>{doc.plans.heading}</h2>
          <p>{doc.plans.intro}</p>
          <div className="mt-8">
            {(["free", "pro"] as const).map(tier => {
              const plan = doc.plans[tier];
              return <article key={tier}>
                <h3>{plan.name}</h3>
                <strong>{plan.price}</strong>
                {tier === "pro" && <p>{doc.plans.pro.tagline}</p>}
                <ul>{plan.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
                <a className={tier === "pro" ? "btn btn-primary" : "btn btn-secondary"} href="#windows-beta">{doc.form.button} ↗</a>
              </article>;
            })}
          </div>
          <p className="mt-6 max-w-3xl text-sm">{doc.plans.note}</p>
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
