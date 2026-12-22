// Configuración centralizada de URLs externas y datos legales de CloakView.
// Todas las referencias externas del sitio DEBEN pasar por este archivo.
// Mientras GITHUB_RELEASES/GITHUB_REPO contengan "OWNER", el repo aún no
// existe: la UI debe mostrar un estado "próximamente" explícito, nunca un
// enlace roto ni un error silencioso.

export const GITHUB_API = "https://api.github.com";
export const OPENAI_API_KEYS = "https://platform.openai.com/api-keys";
export const OPENAI_STATUS = "https://status.openai.com/";

export const siteConfig = {
  name: "CloakView",
  // Dominios con marca libre; .com queda explícitamente excluido (brief).
  url: "https://getcloakview.com",
  description: {
    en: "Your private meeting copilot. Your API key, your control.",
    es: "Tu copiloto privado de reuniones. Tu clave, tu control.",
  },
  // El eslogan oficial, palabra por palabra (el del hero y el de las imágenes para redes).
  // Va en el schema y en cualquier lugar donde una frase corta valga más que el resumen.
  tagline: {
    en: "A meeting copilot only you can see",
    es: "Un copiloto de reuniones que solo tú puedes ver",
  },

  // --- Placeholders pendientes de valores reales ---
  GITHUB_RELEASES: "https://github.com/baphomet444/cloakview/releases/latest",
  GITHUB_REPO: "https://github.com/baphomet444/cloakview",
  // Única URL pública de descarga (src/app/api/dl/route.ts): firma un token de
  // 15 minutos y entrega el DMG de la última release, sin que el binario tenga
  // una ruta pública estable. Sigue sirviendo cuando el repo sea privado.
  DOWNLOAD_URL: "/api/dl",
  // Enlaces viejos ya compartidos; next.config.ts los redirige a DOWNLOAD_URL.
  LEGACY_DOWNLOAD_URL: "/dl/mac",
  // Perfil limpio, sin los parámetros del QR con el que se compartió.
  INSTAGRAM_URL: "https://www.instagram.com/cloak_view",
  // Cuentas creadas para el lanzamiento (nov-2026). Los handles son los públicos:
  // PH @cloakview, X @CloakViewPro, LinkedIn /in/cloakview-pro.
  PRODUCT_HUNT_URL: "https://www.producthunt.com/@cloakview",
  X_URL: "https://x.com/CloakViewPro",
  LINKEDIN_URL: "https://www.linkedin.com/in/cloakview-pro-a2b072451/",
  SUPPORT_EMAIL: "support@getcloakview.com",
  LEGAL_ENTITY: "TRUST PILOT LLC",
  // Sustituir solo por hashes SHA-256 publicados para los artefactos reales.
  SHA256_ARM64:
    "7fbcbb352e121aa4edf4888efada7e30ca2803c1a68b15e8b7505de5c956bbad" as
      string | null,
  SHA256_INTEL: null as string | null,
  SHA256_WINDOWS: null as string | null,
  // CloakView Pro: URL del checkout de Polar (el link del producto, "Buy").
  // Mientras sea null, la tarjeta de precio muestra "Coming soon". Las keys las
  // emite Polar por el beneficio License keys del producto; la app las valida
  // contra api.polar.sh (ver src-tauri/src/license/polar.rs).
  PRO_CHECKOUT_URL:
    "https://buy.polar.sh/polar_cl_ogcfheRmLpOwHZJtGYQlcNTJcoaNp58vHcpiY30iI2g" as
      string | null,

  // --- Términos legales ---
  LEGAL_UPDATED: "2026-12-22", // ISO date: divulgación de la lista de correo / espera de Windows en privacidad
  LEGAL_JURISDICTION: "Florida, USA",

  locales: ["en", "es"] as const,
  defaultLocale: "en" as const,
} as const;

export type Locale = (typeof siteConfig.locales)[number];

/** Redes con perfil público. Para sumar una: agregá acá su URL y su glifo en social-links.tsx. */
export type SocialName =
  | "github"
  | "instagram"
  | "x"
  | "producthunt"
  | "youtube"
  | "linkedin"
  | "discord"
  | "telegram"
  | "tiktok"
  | "mastodon"
  | "bluesky";

export const SOCIAL_LINKS: readonly {
  name: SocialName;
  url: string;
  label: string;
}[] = [
  { name: "producthunt", url: siteConfig.PRODUCT_HUNT_URL, label: "Product Hunt" },
  { name: "x", url: siteConfig.X_URL, label: "X" },
  { name: "linkedin", url: siteConfig.LINKEDIN_URL, label: "LinkedIn" },
  { name: "instagram", url: siteConfig.INSTAGRAM_URL, label: "Instagram" },
  { name: "github", url: siteConfig.GITHUB_REPO, label: "GitHub" },
];

/**
 * URLs para `sameAs` del JSON-LD. Sale de SOCIAL_LINKS para que el pie y los
 * datos estructurados no puedan desincronizarse: sumar una red es un solo edit.
 */
export const SOCIAL_SAME_AS: readonly string[] = SOCIAL_LINKS.map((s) => s.url);


/** True mientras el repo de GitHub no se haya creado todavía. */
export function isGithubPending(): boolean {
  return (
    siteConfig.GITHUB_RELEASES.includes("OWNER") ||
    siteConfig.GITHUB_REPO.includes("OWNER")
  );
}

/** True mientras la razón social legal sea un placeholder. */
export function isLegalEntityPending(): boolean {
  return siteConfig.LEGAL_ENTITY.startsWith("PLACEHOLDER");
}
