import type { Locale } from "@/site.config";

export const platformSlugs = ["zoom", "google-meet", "microsoft-teams", "interviews", "sales-calls"] as const;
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
    interviews: en("Interviews", {
      title: "Private AI interview copilot for Mac — prepare and take better notes",
      description:
        "CloakView is a private AI copilot for interviews on Mac: live transcription, notes and suggested replies in an overlay only you see. No bot joins, no account, your own OpenAI key.",
      h1: "A private AI copilot for interviews on your Mac",
      standfirst:
        "Use CloakView to prepare, follow the conversation and capture what was actually said. It transcribes your interview live and suggests clear replies in a private overlay only you see — no bot joins the call, and your notes stay on your Mac.",
      sections: [
        {
          title: "Prepare, listen, and remember what mattered",
          body: "Before the interview, review the role and your talking points. During it, CloakView captures your Mac's system audio locally, transcribes the conversation live and can suggest a clearer way to phrase an answer when you lose your thread. Afterwards, the transcript and notes stay on your Mac so you can write a precise follow-up. It is a preparation and note-taking aid — not a substitute for knowing your work, and you should always follow the interviewer's rules about AI tools.",
        },
        {
          title: "No bot, no extra participant",
          body: "CloakView runs on your Mac and works alongside Zoom, Google Meet or Microsoft Teams without a plugin or host approval. Nothing is added to the participant list. Audio goes directly from your Mac to OpenAI with your own API key; there is no CloakView account or server holding your interviews.",
        },
        {
          title: "Private by design, honest pricing",
          body: "No account, no telemetry, no backend. Transcripts stay on your Mac and your OpenAI key lives in the macOS Keychain. The app is free, CloakView Pro is a one-time $99 purchase, and your only recurring cost is your own OpenAI API usage billed directly by OpenAI.",
        },
      ],
      steps: [
        "Download CloakView free for macOS 14.2+ on Apple Silicon — no account, no email.",
        "Paste your own OpenAI API key. It is stored in your Mac's Keychain.",
        "Join your interview as usual, check the interviewer's AI policy, and summon the overlay with a shortcut.",
      ],
      faq: [
        {
          q: "Does a bot join my interview?",
          a: "No. CloakView runs on your Mac and captures system audio locally. Nothing is added to the participant list and the interviewer never has to approve a plugin or guest.",
        },
        {
          q: "Should I use CloakView in every interview?",
          a: "Only where it fits the rules. CloakView is for preparation, live notes and clearer phrasing; if an employer or interviewer prohibits AI assistance, follow their policy. Your experience and honest answers still have to carry the interview.",
        },
        {
          q: "Where do my interview transcripts go?",
          a: "They stay on your Mac. Audio goes directly to OpenAI with your own key for transcription; there is no CloakView account or server holding your interviews.",
        },
        {
          q: "What does it cost?",
          a: "The app is free and Pro is $99 once. Your only recurring cost is your own OpenAI API usage, billed by OpenAI at their public rates.",
        },
      ],
    }),
    "sales-calls": en("Sales calls", {
      title: "AI copilot for sales calls on Mac — no bot joins the call",
      description:
        "CloakView is a private AI copilot for sales calls on Mac: live transcription, objection handling suggestions and notes in an overlay only you see. No bot, no account, your own OpenAI key.",
      h1: "A private AI copilot for sales calls, with no bot on the line",
      standfirst:
        "CloakView transcribes your sales call live, surfaces suggested replies when objections come up and keeps the notes on your Mac — in a private overlay only you see. Your prospect never meets an extra participant.",
      sections: [
        {
          title: "Stay in the conversation, not in your notes",
          body: "CloakView captures your Mac's system audio locally during Zoom, Google Meet or Microsoft Teams calls, transcribes both sides live and suggests concise replies for pricing, timing and competitor questions. You keep eye contact and momentum while the transcript captures commitments, names and next steps for your follow-up.",
        },
        {
          title: "No bot to explain to a prospect",
          body: "Nothing joins the meeting, no plugin needs host approval, and no recording guest appears in the participant list. Audio goes directly from your Mac to OpenAI with your own API key. There is no CloakView account or server storing your pipeline conversations.",
        },
        {
          title: "Private by design, honest pricing",
          body: "Transcripts and notes stay on your Mac, your OpenAI key lives in the macOS Keychain, and you can revoke it at any time. The app is free, CloakView Pro is a one-time $99 purchase, and your only recurring cost is your own OpenAI API usage billed directly by OpenAI — no per-seat subscription.",
        },
      ],
      steps: [
        "Download CloakView free for macOS 14.2+ on Apple Silicon — no account, no email.",
        "Paste your own OpenAI API key. It is stored in your Mac's Keychain.",
        "Join your sales call as usual and summon the overlay with a shortcut.",
      ],
      faq: [
        {
          q: "Will my prospect see a bot or recording guest?",
          a: "No. CloakView runs on your Mac and captures system audio locally. Nothing is added to the participant list and no plugin needs approval.",
        },
        {
          q: "Can it help with objections in real time?",
          a: "Yes. Live transcription feeds suggested replies you can adapt for pricing, timing and competitor questions. You decide what to say — CloakView just keeps a clear answer within reach.",
        },
        {
          q: "Where do my call transcripts go?",
          a: "They stay on your Mac. Audio goes directly to OpenAI with your own key for transcription; there is no CloakView account or server holding your sales calls.",
        },
        {
          q: "What does it cost per seat?",
          a: "There is no per-seat subscription. The app is free, Pro is $99 once, and your only recurring cost is your own OpenAI API usage billed by OpenAI.",
        },
      ],
    }),
  },
  es: {
    zoom: es("Zoom", {}),
    "google-meet": es("Google Meet", {}),
    "microsoft-teams": es("Microsoft Teams", {}),
    interviews: es("Entrevistas", {
      title: "Copiloto privado de IA para entrevistas en Mac — prepárate y toma mejores notas",
      description:
        "CloakView es un copiloto privado de IA para entrevistas en Mac: transcripción en vivo, notas y respuestas sugeridas en una ventana que solo tú ves. Sin bot, sin cuenta, con tu propia clave de OpenAI.",
      h1: "Un copiloto privado de IA para entrevistas en tu Mac",
      standfirst:
        "Usa CloakView para prepararte, seguir la conversación y capturar lo que realmente se dijo. Transcribe tu entrevista en vivo y sugiere respuestas claras en una ventana privada que solo tú ves — ningún bot se une a la llamada y tus notas se quedan en tu Mac.",
      sections: [
        {
          title: "Prepárate, escucha y recuerda lo importante",
          body: "Antes de la entrevista, repasa el puesto y tus puntos clave. Durante la llamada, CloakView captura el audio del sistema de tu Mac en local, transcribe la conversación en vivo y puede sugerir una forma más clara de formular una respuesta cuando pierdes el hilo. Después, la transcripción y las notas se quedan en tu Mac para escribir un seguimiento preciso. Es una ayuda de preparación y notas — no sustituye conocer tu trabajo, y siempre debes seguir las reglas del entrevistador sobre herramientas de IA.",
        },
        {
          title: "Sin bot, sin participante extra",
          body: "CloakView corre en tu Mac y funciona junto a Zoom, Google Meet o Microsoft Teams sin plugins ni aprobación del anfitrión. Nada se añade a la lista de participantes. El audio va directo de tu Mac a OpenAI con tu propia clave de API; no hay cuenta ni servidor de CloakView guardando tus entrevistas.",
        },
        {
          title: "Privado por diseño, precios honestos",
          body: "Sin cuenta, sin telemetría, sin backend. Las transcripciones se quedan en tu Mac y tu clave de OpenAI vive en el llavero de macOS. La app es gratis, CloakView Pro es un pago único de 99 USD y tu único costo recurrente es tu propio consumo de la API de OpenAI, facturado directo por OpenAI.",
        },
      ],
      steps: [
        "Descarga CloakView gratis para macOS 14.2+ en Apple Silicon — sin cuenta, sin correo.",
        "Pega tu propia clave de la API de OpenAI. Se guarda en el llavero de tu Mac.",
        "Entra a tu entrevista como siempre, revisa la política de IA del entrevistador y abre la ventana con un atajo.",
      ],
      faq: [
        {
          q: "¿Un bot se une a mi entrevista?",
          a: "No. CloakView corre en tu Mac y captura el audio del sistema en local. Nada se añade a la lista de participantes y el entrevistador nunca tiene que aprobar un plugin o invitado.",
        },
        {
          q: "¿Debo usar CloakView en todas las entrevistas?",
          a: "Solo donde encaje con las reglas. CloakView sirve para prepararte, tomar notas en vivo y formular con claridad; si una empresa o entrevistador prohíbe la ayuda de IA, sigue su política. Tu experiencia y tus respuestas honestas siguen siendo lo que sostiene la entrevista.",
        },
        {
          q: "¿A dónde van las transcripciones de mis entrevistas?",
          a: "Se quedan en tu Mac. El audio va directo a OpenAI con tu propia clave para transcribirse; no hay cuenta ni servidor de CloakView guardando tus entrevistas.",
        },
        {
          q: "¿Cuánto cuesta?",
          a: "La app es gratis y Pro cuesta 99 USD una sola vez. Tu único costo recurrente es tu propio consumo de la API de OpenAI, facturado por OpenAI a sus tarifas públicas.",
        },
      ],
    }),
    "sales-calls": es("Llamadas de ventas", {
      title: "Copiloto de IA para llamadas de ventas en Mac — sin bot en la llamada",
      description:
        "CloakView es un copiloto privado de IA para llamadas de ventas en Mac: transcripción en vivo, respuestas sugeridas ante objeciones y notas en una ventana que solo tú ves. Sin bot, sin cuenta, con tu propia clave de OpenAI.",
      h1: "Un copiloto privado de IA para ventas, sin bot en la línea",
      standfirst:
        "CloakView transcribe tu llamada de ventas en vivo, sugiere respuestas cuando aparecen objeciones y guarda las notas en tu Mac — en una ventana privada que solo tú ves. Tu prospecto nunca se encuentra con un participante extra.",
      sections: [
        {
          title: "Quédate en la conversación, no en tus notas",
          body: "CloakView captura el audio del sistema de tu Mac en local durante llamadas de Zoom, Google Meet o Microsoft Teams, transcribe ambos lados en vivo y sugiere respuestas concisas para preguntas de precio, tiempos y competencia. Mantienes el contacto visual y el ritmo mientras la transcripción captura compromisos, nombres y próximos pasos para tu seguimiento.",
        },
        {
          title: "Sin bot que explicar a un prospecto",
          body: "Nada se une a la reunión, ningún plugin necesita aprobación del anfitrión y ningún invitado de grabación aparece en la lista de participantes. El audio va directo de tu Mac a OpenAI con tu propia clave de API. No hay cuenta ni servidor de CloakView guardando las conversaciones de tu pipeline.",
        },
        {
          title: "Privado por diseño, precios honestos",
          body: "Las transcripciones y notas se quedan en tu Mac, tu clave de OpenAI vive en el llavero de macOS y puedes revocarla cuando quieras. La app es gratis, CloakView Pro es un pago único de 99 USD y tu único costo recurrente es tu propio consumo de la API de OpenAI, facturado directo por OpenAI — sin suscripción por usuario.",
        },
      ],
      steps: [
        "Descarga CloakView gratis para macOS 14.2+ en Apple Silicon — sin cuenta, sin correo.",
        "Pega tu propia clave de la API de OpenAI. Se guarda en el llavero de tu Mac.",
        "Entra a tu llamada de ventas como siempre y abre la ventana con un atajo.",
      ],
      faq: [
        {
          q: "¿Mi prospecto verá un bot o un invitado de grabación?",
          a: "No. CloakView corre en tu Mac y captura el audio del sistema en local. Nada se añade a la lista de participantes y ningún plugin necesita aprobación.",
        },
        {
          q: "¿Puede ayudar con objeciones en tiempo real?",
          a: "Sí. La transcripción en vivo alimenta respuestas sugeridas que puedes adaptar para preguntas de precio, tiempos y competencia. Tú decides qué decir — CloakView solo mantiene una respuesta clara a tu alcance.",
        },
        {
          q: "¿A dónde van las transcripciones de mis llamadas?",
          a: "Se quedan en tu Mac. El audio va directo a OpenAI con tu propia clave para transcribirse; no hay cuenta ni servidor de CloakView guardando tus llamadas de ventas.",
        },
        {
          q: "¿Cuánto cuesta por usuario?",
          a: "No hay suscripción por usuario. La app es gratis, Pro cuesta 99 USD una sola vez y tu único costo recurrente es tu propio consumo de la API de OpenAI, facturado por OpenAI.",
        },
      ],
    }),
  },
};
