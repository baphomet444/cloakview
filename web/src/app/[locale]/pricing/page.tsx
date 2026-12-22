import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/lib/get-dictionary";
import { absoluteUrl, localePath, ogImages, ogLocale, twitterCard } from "@/lib/seo";
import type { Locale } from "@/site.config";
import { PricingHero } from "@/components/pricing/pricing-hero";
import { CostEstimator } from "@/components/pricing/cost-estimator";
import { RoadmapNote } from "@/components/pricing/roadmap-note";
import { DownloadButton } from "@/components/download-button";
import { NewsletterForm } from "@/components/newsletter-form";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const path = localePath(locale, "/pricing");
  return {
    title: dict.pricing.title,
    description: dict.pricing.description,
    // Its own canonical: without it the page inherited the layout's, which is the home page.
    alternates: { canonical: path, languages: { en: "/pricing", es: "/es/pricing", "x-default": "/pricing" } },
    openGraph: {
      type: "website",
      title: dict.pricing.title,
      description: dict.pricing.description,
      url: absoluteUrl(locale, "/pricing"),
      locale: ogLocale(locale),
      images: ogImages(locale, dict.meta.ogAlt),
    },
    twitter: twitterCard(locale, dict.meta.ogAlt),
  };
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <>
      <PricingHero dict={dict.pricing.hero} />
      <CostEstimator dict={dict.pricing.estimator} />
      <RoadmapNote dict={dict.pricing.roadmap} />
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-foreground">
            {dict.pricing.cta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted">
            {dict.pricing.cta.body}
          </p>
          <div className="mt-8">
            <DownloadButton
              label={dict.pricing.cta.button}
              soonLabel={dict.pricing.cta.soon}
            />
          </div>
          <p className="mt-6 text-sm text-muted">{dict.pricing.cta.note}</p>
          <p className="mt-3 text-sm text-muted">
            {locale === "en" ? "On Windows? The same pricing is planned there — " : "¿Usas Windows? Allí se prevé el mismo precio: "}
            <Link
              href={locale === "en" ? "/windows" : "/es/windows"}
              className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
            >
              {locale === "en" ? "join the Windows waitlist" : "únete a la lista de espera de Windows"}
            </Link>
            .
          </p>
        </div>
      </section>
      {process.env.NEWSLETTER_ENDPOINT ? (
        <NewsletterForm dict={dict.newsletter} locale={locale} source="pricing" />
      ) : null}
    </>
  );
}
