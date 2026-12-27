import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { getDictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/site.config";
import { absoluteUrl, ogImages, ogLocale } from "@/lib/seo";
import { ProductTour } from "@/components/product-tour";
import { Hero } from "@/components/hero";
import { HowItWorks } from "@/components/how-it-works";
import { FeaturesGrid } from "@/components/features-grid";
import { CostsSection } from "@/components/costs-section";
import { Faq } from "@/components/faq";
import { DownloadCta } from "@/components/download-cta";
import { NewsletterForm } from "@/components/newsletter-form";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  return {
    title: dict.home.title,
    description: dict.home.description,
    openGraph: {
      type: "website",
      title: dict.home.title,
      description: dict.home.description,
      url: absoluteUrl(locale),
      locale: ogLocale(locale),
      images: ogImages(locale, dict.meta.ogAlt),
    },
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);

  return (
    <>
      <Hero dict={dict.home.hero} locale={locale} />
      <ProductTour locale={locale} />
      <HowItWorks dict={dict.home.how} />
      <FeaturesGrid dict={dict.home.features} />
      <div className="cv-photo"><Image src="/media/desk-hero-window.jpg" alt={dict.home.hero.heroImageAlt} width={1280} height={910} className="h-auto w-full"/></div>
      <CostsSection dict={dict.home.costs} />
      <Faq dict={dict.home.faq} />
      <DownloadCta dict={dict.home.download} />
      <p className="-mt-10 pb-16 text-center text-sm text-muted">
        {locale === "en" ? "On Windows? CloakView for Windows is in development — " : "¿Usas Windows? CloakView para Windows está en desarrollo: "}
        <Link
          href={locale === "en" ? "/windows" : "/es/windows"}
          className="font-medium text-foreground underline underline-offset-4 hover:text-accent"
        >
          {locale === "en" ? "join the waitlist" : "únete a la lista de espera"}
        </Link>
        .
      </p>
      {process.env.NEWSLETTER_ENDPOINT ? (
        <NewsletterForm dict={dict.newsletter} locale={locale} source="home" />
      ) : null}
    </>
  );
}
