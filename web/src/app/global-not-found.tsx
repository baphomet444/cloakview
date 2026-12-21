import type { Metadata } from "next";
import { Geist, Unbounded } from "next/font/google";
import Link from "next/link";
import "./[locale]/globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const unbounded = Unbounded({ variable: "--font-unbounded", subsets: ["latin"], weight: ["700"] });

export const metadata: Metadata = {
  title: "Page not found · Página no encontrada · CloakView",
  description:
    "This CloakView page does not exist. Esta página de CloakView no existe.",
  robots: { index: false, follow: true },
};

const linkClass =
  "inline-flex items-center rounded-full border border-border px-6 py-3 font-semibold text-foreground transition-colors hover:text-accent";
const ctaClass =
  "inline-flex items-center rounded-full bg-accent px-6 py-3 font-semibold text-white transition-opacity hover:opacity-90";

export default function GlobalNotFound() {
  return (
    <html lang="en" className={`${geistSans.variable} ${unbounded.variable} h-full`}>
      <body className="min-h-full antialiased">
        <article className="mx-auto max-w-5xl px-6 py-20">
          <p className="font-display text-6xl font-semibold tracking-tight text-accent">404</p>

          <h1 className="mt-6 font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
            This page kept itself private.
          </h1>
          <p className="mt-5 max-w-3xl text-xl leading-relaxed text-muted">
            The page you are looking for does not exist — unlike CloakView&apos;s overlay,
            it is not hiding anywhere on this site.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/" className={ctaClass}>Back home</Link>
            <Link href="/download" className={linkClass}>Download free for Mac</Link>
            <Link href="/pricing" className={linkClass}>See pricing</Link>
          </div>

          <hr className="my-14 border-border" />

          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            Esta página se quedó en privado.
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
            La página que buscas no existe — a diferencia de la ventana de CloakView,
            no está escondida en ninguna parte de este sitio.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/es" className={ctaClass}>Volver al inicio</Link>
            <Link href="/es/download" className={linkClass}>Descargar gratis para Mac</Link>
            <Link href="/es/pricing" className={linkClass}>Ver precios</Link>
          </div>
        </article>
      </body>
    </html>
  );
}
