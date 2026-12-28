import type { Locale } from "@/site.config";

/**
 * Landing de lista de espera para Windows. Honesta por diseño: la versión de
 * Windows está en desarrollo, no hay fecha pública y nada de esta página debe
 * leerse como disponibilidad actual. El precio y el modelo (gratis + Pro $99
 * pago único, clave propia de OpenAI) son los previstos, en paridad con Mac.
 */

export const windowsPath = (locale: Locale) =>
  `${locale === "en" ? "" : "/es"}/windows`;

export type WindowsDoc = {
  title: string;
  description: string;
  badge: string;
  h1: string;
  standfirst: string;
  sections: { title: string; body: string }[];
  plans: {
    heading: string;
    intro: string;
    free: { name: string; price: string; features: string[] };
    pro: { name: string; price: string; tagline: string; features: string[] };
    note: string;
  };
  faqHeading: string;
  faq: { q: string; a: string }[];
  form: {
    title: string;
    body: string;
    placeholder: string;
    button: string;
    sending: string;
    done: string;
    success: string;
    invalid: string;
    error: string;
    unavailable: string;
    note: string;
  };
  macNote: string;
  macLink: string;
};

const en: WindowsDoc = {
  title: "CloakView for Windows | AI Meeting Copilot Beta",
  description:
    "Join the CloakView Windows beta waitlist. A private AI meeting copilot with live transcription, suggested replies, no meeting bot and your own OpenAI key.",
  badge: "In development — not available yet",
  h1: "CloakView for Windows is coming",
  standfirst:
    "The private meeting copilot that only you can see is being built for Windows. No bot joins your Zoom, Google Meet or Microsoft Teams call, and the suggested replies live in a private overlay on your screen. Join the waitlist and we will email you when the beta opens.",
  sections: [
    {
      title: "Same idea as the Mac version",
      body: "CloakView listens to your call from your own computer, transcribes it live and suggests what to say next, in English or Spanish. Nothing is added to the participant list, no plugin is installed in your meeting app, and the host never has to approve anything. The overlay is designed to stay out of the window you share.",
    },
    {
      title: "Private by design, not by promise",
      body: "No CloakView account and no CloakView server in between. You use your own OpenAI API key, audio goes directly from your computer to OpenAI for transcription and suggestions, and your transcripts stay stored locally on your machine. You can revoke your key at any time.",
    },
    {
      title: "Honest pricing, planned in parity with Mac",
      body: "The plan is the same as on Mac: free to try with your own OpenAI key (you pay only your own OpenAI usage, typically a few dollars a month), and CloakView Pro as a one-time $99 purchase — not monthly, not yearly. Final Windows pricing will be confirmed at launch; joining the waitlist costs nothing and commits you to nothing.",
    },
  ],
  plans: {
    heading: "Free vs Pro: what's the difference?",
    intro:
      "The Windows version is planned with the same model as Mac today. Start free, and move to Pro only if you need the extra tools. Both plans use your own OpenAI key, and neither needs an account or a subscription.",
    free: {
      name: "Free",
      price: "$0",
      features: [
        "Live transcription of your call — the system audio, what the other participants say",
        "Answer suggestions in the private overlay only you can see",
        "No bot joins the call",
        "Global shortcuts to show and hide the overlay",
        "English and Spanish",
        "Transcripts stored locally on your computer",
        "Your own OpenAI key — no account, no subscription",
      ],
    },
    pro: {
      name: "Pro",
      price: "$99 one-time (planned)",
      tagline: "Everything in Free, plus:",
      features: [
        "Screen — CloakView reads a question or task on your screen and suggests what to answer",
        "Live translation of the conversation",
        "Notes — your personal context (notes, résumé and goals) shapes the answers",
        "Transcription of your own microphone — your side of the call too",
        "Diagrams drawn for you",
        "History with search across your past meetings",
        "Priority support — a reply within one business day",
      ],
    },
    note: "Planned for Windows in parity with the Mac version; final Windows pricing will be confirmed at launch. With both plans you pay OpenAI directly for your own usage, at their listed rates.",
  },
  faqHeading: "Questions",
  faq: [
    {
      q: "When will CloakView for Windows be available?",
      a: "It is in development and we are not announcing a date yet. The waitlist is how we measure demand and build the beta cohort: if you join, you will hear about the beta before the public launch.",
    },
    {
      q: "Which Windows versions will it support?",
      a: "The target is Windows 10 version 2004 or later and Windows 11, which is what the private overlay needs to stay out of screen shares. Final requirements will be confirmed with the beta.",
    },
    {
      q: "Will a bot join my meeting?",
      a: "No. Like the Mac version, CloakView runs on your own computer and captures system audio locally. Nothing joins the call and nobody sees an extra participant.",
    },
    {
      q: "What will it cost?",
      a: "Free to try with your own OpenAI API key, with Pro planned at $99 one-time, the same as Mac. You pay OpenAI directly for your own usage at their listed rates, with no markup from us.",
    },
    {
      q: "What happens with my email if I join the waitlist?",
      a: "It is stored by our email provider and used only for CloakView product updates, including the Windows beta and launch. No spam, one click unsubscribes, and the details are in our privacy policy.",
    },
  ],
  form: {
    title: "Join the Windows waitlist",
    body: "Leave your email and we will tell you when the Windows beta opens. That is the whole deal: no account, no payment, no commitment.",
    placeholder: "you@example.com",
    button: "Join the waitlist",
    sending: "Sending…",
    done: "Check your inbox",
    success: "Almost there! Open the confirmation email from CloakView and confirm your subscription. If you don't see it, check Spam or Junk.",
    invalid: "That address doesn't look like an email.",
    error: "Couldn't save it right now. Please try again in a minute.",
    unavailable: "The list isn't open yet. Try again soon.",
    note: "Occasional product updates and the Windows launch notice. No spam; one-click unsubscribe. Buttondown receives your IP when available to prevent signup abuse.",
  },
  macNote: "Already on a Mac?",
  macLink: "Download CloakView free for macOS",
};

const es: WindowsDoc = {
  title: "CloakView para Windows | Copiloto de IA (beta)",
  description:
    "Únete a la lista de espera de CloakView para Windows: copiloto privado de reuniones con transcripción en vivo, sugerencias, sin bots y con tu clave de OpenAI.",
  badge: "En desarrollo — aún no disponible",
  h1: "CloakView viene a Windows",
  standfirst:
    "El copiloto privado de reuniones que solo tú puedes ver se está construyendo para Windows. Ningún bot entra a tu llamada de Zoom, Google Meet o Microsoft Teams, y las respuestas sugeridas viven en un overlay privado en tu pantalla. Únete a la lista de espera y te avisaremos por correo cuando abra la beta.",
  sections: [
    {
      title: "La misma idea que la versión de Mac",
      body: "CloakView escucha tu llamada desde tu propia computadora, la transcribe en vivo y te sugiere qué decir, en español o en inglés. Nada se suma a la lista de participantes, no se instala ningún plugin en tu app de reuniones y el anfitrión no tiene que aprobar nada. El overlay está diseñado para quedar fuera de la ventana que compartes.",
    },
    {
      title: "Privado por diseño, no por promesa",
      body: "Sin cuenta de CloakView y sin servidor de CloakView en el medio. Usas tu propia clave de API de OpenAI, el audio va directo de tu computadora a OpenAI para la transcripción y las sugerencias, y tus transcripciones quedan guardadas localmente en tu equipo. Puedes revocar tu clave en cualquier momento.",
    },
    {
      title: "Precio honesto, previsto en paridad con Mac",
      body: "El plan es el mismo que en Mac: gratis para probar con tu propia clave de OpenAI (pagas solo tu propio uso de OpenAI, normalmente unos pocos dólares al mes), y CloakView Pro como pago único de $99 — sin mensualidad y sin anualidad. El precio final de Windows se confirmará en el lanzamiento; unirte a la lista no cuesta nada ni te compromete a nada.",
    },
  ],
  plans: {
    heading: "Gratis vs Pro: ¿cuál es la diferencia?",
    intro:
      "La versión de Windows está prevista con el mismo modelo que hoy tiene Mac. Empieza gratis y pasa a Pro solo si necesitas las herramientas extra. Ambos planes usan tu propia clave de OpenAI, y ninguno pide cuenta ni suscripción.",
    free: {
      name: "Gratis",
      price: "$0",
      features: [
        "Transcripción en vivo de tu llamada: el audio del sistema, lo que dicen los demás",
        "Sugerencias de respuesta en el overlay privado que solo tú ves",
        "Ningún bot entra a la llamada",
        "Atajos globales para mostrar y ocultar el overlay",
        "Español e inglés",
        "Transcripciones guardadas localmente en tu computadora",
        "Tu propia clave de OpenAI: sin cuenta y sin suscripción",
      ],
    },
    pro: {
      name: "Pro",
      price: "$99 pago único (previsto)",
      tagline: "Todo lo de Gratis, más:",
      features: [
        "Screen: CloakView lee una pregunta o tarea de tu pantalla y te sugiere qué responder",
        "Traducción en vivo de la conversación",
        "Notes: tu contexto personal (notas, currículum y objetivos) adapta las respuestas",
        "Transcripción de tu propio micrófono: también tu lado de la llamada",
        "Diagramas generados para ti",
        "History con búsqueda en tus reuniones pasadas",
        "Soporte prioritario: respuesta en 1 día hábil",
      ],
    },
    note: "Previsto para Windows en paridad con la versión de Mac; el precio final de Windows se confirmará en el lanzamiento. En ambos planes pagas a OpenAI directamente por tu propio uso, a sus tarifas publicadas.",
  },
  faqHeading: "Preguntas",
  faq: [
    {
      q: "¿Cuándo estará disponible CloakView para Windows?",
      a: "Está en desarrollo y todavía no anunciamos una fecha. La lista de espera es cómo medimos la demanda y armamos el grupo de la beta: si te unes, sabrás de la beta antes del lanzamiento público.",
    },
    {
      q: "¿Qué versiones de Windows soportará?",
      a: "El objetivo es Windows 10 versión 2004 o posterior y Windows 11, que es lo que el overlay privado necesita para quedar fuera de lo que compartes en pantalla. Los requisitos finales se confirmarán con la beta.",
    },
    {
      q: "¿Un bot va a entrar a mi reunión?",
      a: "No. Igual que la versión de Mac, CloakView corre en tu propia computadora y captura el audio del sistema localmente. Nada entra a la llamada y nadie ve un participante extra.",
    },
    {
      q: "¿Cuánto va a costar?",
      a: "Gratis para probar con tu propia clave de API de OpenAI, con Pro previsto a $99 pago único, igual que en Mac. Pagas a OpenAI directamente por tu propio uso, a sus tarifas publicadas, sin recargo de nuestra parte.",
    },
    {
      q: "¿Qué pasa con mi correo si me uno a la lista?",
      a: "Lo guarda nuestro proveedor de correo y se usa solo para novedades de CloakView, incluida la beta y el lanzamiento de Windows. Sin spam, baja en un clic, y el detalle está en nuestra política de privacidad.",
    },
  ],
  form: {
    title: "Únete a la lista de espera de Windows",
    body: "Deja tu correo y te avisaremos cuando abra la beta de Windows. Eso es todo: sin cuenta, sin pago y sin compromiso.",
    placeholder: "tu@ejemplo.com",
    button: "Unirme a la lista",
    sending: "Enviando…",
    done: "Revisa tu correo",
    success: "¡Casi listo! Abre el correo de confirmación de CloakView y confirma tu suscripción. Si no lo ves, revisa Spam o Correo no deseado.",
    invalid: "Esa dirección no parece un email.",
    error: "No se pudo guardar ahora. Inténtalo otra vez en un minuto.",
    unavailable: "La lista aún no está abierta. Prueba pronto.",
    note: "Novedades ocasionales y el aviso de lanzamiento de Windows. Sin spam; baja en un clic. Buttondown recibe tu IP cuando está disponible para prevenir registros abusivos.",
  },
  macNote: "¿Ya usas Mac?",
  macLink: "Descarga CloakView gratis para macOS",
};

export const windowsDocs: Record<Locale, WindowsDoc> = { en, es };
