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
  const home = locale === "en" ? "/" : "/es";
  const dl = locale === "en" ? "/download" : "/es/download";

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

        <p className="inline-flex items-center rounded-full border border-border px-3 py-1 text-sm font-medium text-muted">
          {doc.badge}
        </p>
        <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          {doc.h1}
        </h1>
        <p className="mt-5 max-w-3xl text-xl leading-relaxed text-muted">{doc.standfirst}</p>

        <p className="mt-6 text-sm text-muted">
          {doc.macNote}{" "}
          <Link href={dl} className="font-medium text-foreground underline underline-offset-4 hover:text-accent">
            {doc.macLink}
          </Link>
        </p>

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
      <NewsletterForm dict={doc.form} locale={locale} source="windows" list="windows" />
    </>
  );
}
