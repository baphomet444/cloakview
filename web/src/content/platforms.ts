import type { Locale } from "@/site.config";

export const platformSlugs = ["zoom", "google-meet", "microsoft-teams"] as const;
export type PlatformSlug = (typeof platformSlugs)[number];

export function isPlatformSlug(value: string): value is PlatformSlug {
  return (platformSlugs as readonly string[]).includes(value);
}

export const platformPath = (locale: Locale, slug: PlatformSlug) =>
  `${locale === "en" ? "" : "/es"}/for/${slug}`;

export type PlatformDoc = {
  name: string;
  title: string;
  description: string;
  h1: string;
  standfirst: string;
  sections: { title: string; body: string }[];
  steps: string[];
  faq: { q: string; a: string }[];
};

const en = (name: string, extra: Partial<PlatformDoc>): PlatformDoc => ({
  name,
  title: `AI meeting assistant for ${name} on Mac — no bot joins`,
  description: `CloakView is a private AI meeting copilot for ${name} on Mac: live transcription and suggested replies in an overlay only you see. No bot, no account, your own OpenAI key.`,
  h1: `A private AI meeting copilot for ${name}, with no bot in the call`,
  standfirst: `CloakView listens to your ${name} call from your Mac, transcribes it live and suggests what to say next — in a private overlay kept out of the window you share. Nothing joins the meeting, and nobody sees an extra participant.`,
  sections: [
    {
      title: `How it works with ${name}`,
      body: `CloakView captures your Mac's system audio locally, so it works alongside ${name} without a plugin, a marketplace app or host approval. The audio goes directly from your Mac to OpenAI with your own API key for live transcription and suggested replies. There is no CloakView server in between, because there is no CloakView server.`,
    },
    {
      title: "Private by design, not by promise",
      body: "No account, no telemetry, no backend. Transcripts and notes stay on your Mac, your OpenAI key lives in the macOS Keychain, and you can revoke it at any time. The overlay is drawn only on your screen: share a window rather than your whole display, and test it in your own meeting app before a call that matters.",
    },
    {
      title: "Honest pricing",
      body: "The CloakView app is free. You pay only your own OpenAI API usage — typically a few dollars a month for regular use — directly to OpenAI at their listed rates, with no markup. CloakView Pro is a one-time $99 purchase that adds more features and also runs on your own key. No subscription renews behind your back.",
    },
  ],
  steps: [
    "Download CloakView free for macOS 14.2+ on Apple Silicon — no account, no email.",
    "Paste your own OpenAI API key. It is stored in your Mac's Keychain.",
    `Join your ${name} call as usual and summon the overlay with a shortcut.`,
  ],
  faq: [
    {
      q: `Does a bot join my ${name} meeting?`,
      a: `No. CloakView runs on your Mac and captures system audio locally. Nothing is added to the participant list, no plugin is installed in ${name}, and the host never has to approve anything.`,
    },
    {
      q: "Can the other side see the overlay when I share my screen?",
      a: "The overlay is kept out of the window you share. Share a single window rather than your whole display, and test it in your own meeting app first — screen-share behaviour varies between apps and versions.",
    },
    {
      q: "Where do my transcripts go?",
      a: "They stay on your Mac. Audio goes directly to OpenAI with your own key for transcription; there is no CloakView account or server holding your meetings.",
    },
    {
      q: "What does it cost?",
      a: "The app is free and Pro is $99 once. Your only recurring cost is your own OpenAI API usage, billed by OpenAI at their public rates.",
    },
  ],
  ...extra,
});

const es = (name: string, extra: Partial<PlatformDoc>): PlatformDoc => ({
  name,
  title: `Asistente de IA para ${name} en Mac — sin bot en la llamada`,
  description: `CloakView es un copiloto privado de IA para ${name} en Mac: transcripción en vivo y respuestas sugeridas en una ventana que solo tú ves. Sin bot, sin cuenta, con tu propia clave de OpenAI.`,
  h1: `Un copiloto privado de IA para ${name}, sin bot en la llamada`,
  standfirst: `CloakView escucha tu llamada de ${name} desde tu Mac, la transcribe en vivo y sugiere qué decir — en una ventana privada que se queda fuera de la ventana que compartes. Nada se une a la reunión y nadie ve un participante extra.`,
  sections: [
    {
      title: `Cómo funciona con ${name}`,
      body: `CloakView captura el audio del sistema de tu Mac en local, así que funciona junto a ${name} sin plugins, sin apps de marketplace y sin aprobación del anfitrión. El audio va directo de tu Mac a OpenAI con tu propia clave de API para la transcripción en vivo y las respuestas sugeridas. No hay servidor de CloakView en el medio, porque no existe tal servidor.`,
    },
    {
      title: "Privado por diseño, no por promesa",
      body: "Sin cuenta, sin telemetría, sin backend. Las transcripciones y notas se quedan en tu Mac, tu clave de OpenAI vive en el llavero de macOS y puedes revocarla cuando quieras. La ventana se dibuja solo en tu pantalla: comparte una ventana en vez de toda la pantalla y pruébala en tu propia app de reuniones antes de una llamada importante.",
    },
    {
      title: "Precios honestos",
      body: "La app de CloakView es gratis. Solo pagas tu propio consumo de la API de OpenAI — normalmente unos pocos dólares al mes con uso regular — directo a OpenAI a sus tarifas publicadas, sin margen. CloakView Pro es un pago único de 99 USD que añade más funciones y también usa tu propia clave. Ninguna suscripción se renueva a tus espaldas.",
    },
  ],
  steps: [
    "Descarga CloakView gratis para macOS 14.2+ en Apple Silicon — sin cuenta, sin correo.",
    "Pega tu propia clave de la API de OpenAI. Se guarda en el llavero de tu Mac.",
    `Entra a tu llamada de ${name} como siempre y abre la ventana con un atajo.`,
  ],
  faq: [
    {
      q: `¿Un bot se une a mi reunión de ${name}?`,
      a: `No. CloakView corre en tu Mac y captura el audio del sistema en local. Nada se añade a la lista de participantes, no se instala ningún plugin en ${name} y el anfitrión nunca tiene que aprobar nada.`,
    },
    {
      q: "¿La otra parte puede ver la ventana cuando comparto pantalla?",
      a: "La ventana se queda fuera de la ventana que compartes. Comparte una sola ventana en vez de toda la pantalla y pruébala antes en tu propia app de reuniones: el comportamiento al compartir varía entre apps y versiones.",
    },
    {
      q: "¿A dónde van mis transcripciones?",
      a: "Se quedan en tu Mac. El audio va directo a OpenAI con tu propia clave para transcribirse; no hay cuenta ni servidor de CloakView guardando tus reuniones.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "La app es gratis y Pro cuesta 99 USD una sola vez. Tu único costo recurrente es tu propio consumo de la API de OpenAI, facturado por OpenAI a sus tarifas públicas.",
    },
  ],
  ...extra,
});

export const platformDocs: Record<Locale, Record<PlatformSlug, PlatformDoc>> = {
  en: {
    zoom: en("Zoom", {}),
    "google-meet": en("Google Meet", {}),
    "microsoft-teams": en("Microsoft Teams", {}),
  },
  es: {
    zoom: es("Zoom", {}),
    "google-meet": es("Google Meet", {}),
    "microsoft-teams": es("Microsoft Teams", {}),
  },
};
