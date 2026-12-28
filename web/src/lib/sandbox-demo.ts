// Deterministic, fictional browser demo. No microphone, network or AI service.
export const transcriptTiming = [700, 2350, 4100] as const;
export const initialSandbox = { phase: "idle", lines: 0, shared: false, compared: false } as const;
export type SandboxState = {
  phase: "idle" | "listening" | "ready" | "answered";
  lines: number;
  shared: boolean;
  compared: boolean;
};
export type SandboxAction = { type: "start" | "tick" | "ask" | "share" | "private" | "reset" };
export function sandboxReducer(state: SandboxState, action: SandboxAction): SandboxState {
  switch (action.type) {
    case "reset": return initialSandbox;
    case "start": return state.phase === "idle" ? { ...initialSandbox, phase: "listening" } : state;
    case "tick": {
      if (state.phase !== "listening") return state;
      const lines = Math.min(state.lines + 1, transcriptTiming.length);
      return { ...state, lines, phase: lines === transcriptTiming.length ? "ready" : "listening" };
    }
    case "ask": return state.phase === "ready" ? { ...state, phase: "answered", shared: false } : state;
    case "share": return state.phase === "answered" ? { ...state, shared: true, compared: true } : state;
    case "private": return { ...state, shared: false };
  }
}

export const sandboxCopy = {
  en: {
    eyebrow: "INTERACTIVE SANDBOX · 30 SEC",
    heading: "Your meeting. Your advantage.",
    intro: "Step into a fictional project meeting. Watch the transcript unfold, request a suggested reply, then compare your view with the shared screen.",
    privacy: "No account · No API key · No download",
    simulated: "SIMULATED MEETING",
    planned: "Windows interface concept · not a released Windows build",
    meeting: "Product launch / weekly sync",
    slide: "Launch readiness",
    slideSub: "Friday is the target. Quality comes first.",
    tasks: ["Checkout QA", "Launch assets", "Dashboard update"],
    statuses: ["In progress", "Ready", "Next sprint"],
    waiting: "Waiting to start the meeting",
    listening: "Listening · simulated transcript",
    ready: "Question detected",
    answerTitle: "Suggested reply",
    answer: "We can still target Friday if checkout QA is the release gate. Let's move the dashboard update to Monday and confirm a go/no-go by Thursday afternoon.",
    transcript: [
      { name: "Alex", time: "00:01", text: "We're aiming to launch this Friday." },
      { name: "Jamie", time: "00:03", text: "Checkout QA needs another day; the dashboard isn't a blocker." },
      { name: "Alex", time: "00:05", text: "Can we still ship on Friday without compromising quality?" },
    ],
    steps: ["Listen", "Ask", "Compare"],
    guide: [
      "Start the simulation to see the conversation in your private overlay.",
      "Watch the sample conversation unfold.",
      "CloakView has context. Request a scripted reply.",
      "See what changes when you switch to the shared screen.",
      "The shared view hides the simulated overlay. Switch back whenever you like.",
    ],
    start: "Start the meeting",
    ask: "Suggest a reply",
    compare: "Show shared screen",
    back: "Back to my view",
    again: "Replay",
    yourView: "Your view",
    sharedView: "Shared screen",
    privateOverlay: "PRIVATE OVERLAY",
    recording: "FICTIONAL",
    noOverlay: "No overlay in this simulated shared view.",
    complete: "Experience complete",
    mac: "Get CloakView for Mac",
    windows: "Join the Windows waitlist",
    disclosure: "Interactive illustration using fictional text and prewritten replies. No real audio, camera, screen capture, or AI request. Actual capture behavior depends on the desktop app and supported sharing method.",
    launch: "Try CloakView in your browser",
  },
  es: {
    eyebrow: "SANDBOX INTERACTIVO · 30 S",
    heading: "Tu reunión. Tu ventaja.",
    intro: "Entra en una reunión de proyecto ficticia. Sigue la transcripción, solicita una respuesta sugerida y compara tu vista con la pantalla compartida.",
    privacy: "Sin cuenta · Sin API key · Sin descarga",
    simulated: "REUNIÓN SIMULADA",
    planned: "Concepto de interfaz para Windows · versión aún no disponible",
    meeting: "Lanzamiento / reunión semanal",
    slide: "Preparación del lanzamiento",
    slideSub: "El viernes es la meta. La calidad es lo primero.",
    tasks: ["Pruebas de pago", "Material de lanzamiento", "Actualizar el panel"],
    statuses: ["En curso", "Listo", "Próximo ciclo"],
    waiting: "Esperando el inicio de la reunión",
    listening: "Escuchando · transcripción simulada",
    ready: "Pregunta detectada",
    answerTitle: "Respuesta sugerida",
    answer: "Podemos mantener el viernes si las pruebas de pago son el requisito de salida. Aplacemos la actualización del panel al lunes y confirmemos la decisión el jueves por la tarde.",
    transcript: [
      { name: "Alex", time: "00:01", text: "Queremos lanzar este viernes." },
      { name: "Jamie", time: "00:03", text: "Las pruebas de pago requieren otro día; el panel no bloquea el lanzamiento." },
      { name: "Alex", time: "00:05", text: "¿Podemos lanzar el viernes sin comprometer la calidad?" },
    ],
    steps: ["Escuchar", "Preguntar", "Comparar"],
    guide: [
      "Inicia la simulación para ver la conversación en tu ventana privada.",
      "Observa cómo avanza la conversación de ejemplo.",
      "CloakView tiene contexto. Solicita una respuesta preparada.",
      "Descubre qué cambia al pasar a la pantalla compartida.",
      "La vista compartida oculta la ventana simulada. Puedes volver a tu vista cuando quieras.",
    ],
    start: "Iniciar reunión",
    ask: "Sugerir respuesta",
    compare: "Ver pantalla compartida",
    back: "Volver a mi vista",
    again: "Repetir",
    yourView: "Tu vista",
    sharedView: "Pantalla compartida",
    privateOverlay: "VENTANA PRIVADA",
    recording: "FICTICIA",
    noOverlay: "Sin ventana privada en esta vista compartida simulada.",
    complete: "Experiencia completada",
    mac: "Descargar CloakView para Mac",
    windows: "Unirme a la lista de espera",
    disclosure: "Ilustración interactiva con texto ficticio y respuestas preparadas. No utiliza audio, cámara, captura de pantalla ni IA real. El comportamiento real de captura depende de la app de escritorio y del método de compartir compatible.",
    launch: "Prueba CloakView en tu navegador",
  },
} as const;
