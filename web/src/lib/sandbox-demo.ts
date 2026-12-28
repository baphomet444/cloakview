// Deterministic, fictional browser demo. No microphone, network or AI service.
export const transcriptTiming = [650, 2350, 4100] as const;
export const answerDelay = 500;
export const answerTiming = [250, 700, 1150] as const;
export const initialSandbox = { phase: "idle", lines: 0, answerChunks: 0, shared: false, compared: false } as const;
export type SandboxState = {
  phase: "idle" | "listening" | "ready" | "streaming" | "answered";
  lines: number;
  answerChunks: number;
  shared: boolean;
  compared: boolean;
};
export type SandboxAction = { type: "start" | "tick" | "answer" | "answerTick" | "share" | "private" | "reset" };
export function sandboxReducer(state: SandboxState, action: SandboxAction): SandboxState {
  switch (action.type) {
    case "reset": return initialSandbox;
    case "start": return state.phase === "idle" ? { ...initialSandbox, phase: "listening" } : state;
    case "tick": {
      if (state.phase !== "listening") return state;
      const lines = Math.min(state.lines + 1, transcriptTiming.length);
      return { ...state, lines, phase: lines === transcriptTiming.length ? "ready" : "listening" };
    }
    case "answer": return state.phase === "ready" ? { ...state, phase: "streaming" } : state;
    case "answerTick": {
      if (state.phase !== "streaming") return state;
      const answerChunks = Math.min(state.answerChunks+1,answerTiming.length);
      return {...state,answerChunks,phase:answerChunks===answerTiming.length?"answered":"streaming"};
    }
    case "share": return state.phase === "answered" ? { ...state, shared: true, compared: true } : state;
    case "private": return { ...state, shared: false };
  }
}

export const sandboxCopy = {
  en: {
    eyebrow: "INTERACTIVE SANDBOX · 30 SEC",
    heading: "Your meeting. Your advantage.",
    intro: "Join a fictional interview. Start listening, see CloakView automatically suggest a reply when the interviewer asks a question, then compare your own view with the shared screen.",
    privacy: "No account · No API key · No download",
    simulated: "SIMULATED INTERVIEW",
    planned: "Windows interface concept · not a released Windows build",
    meeting: "Interview / product team",
    interviewer: "Interviewer",
    candidate: "You",
    waiting: "Start listening to see the transcript here.",
    listening: "Listening…",
    ready: "Question detected · preparing suggestion",
    thinking: "Thinking…",
    askEmpty: "Suggestions will appear here.",
    askPlaceholder: "Ask a question about the conversation…",
    heard: "They said",
    answerTitle: "Suggestion",
    answer: ["I'd first confirm what changed and identify the critical requirements.", " Then I'd review the schedule with the team and propose a clear priority order.", " I'd communicate the tradeoffs early, so we can agree on a realistic deadline."],
    transcript: [
      { name: "Interviewer", time: "00:01", text: "Let's talk about how you manage projects." },
      { name: "You", time: "00:03", text: "Of course. I focus on clear priorities and communication." },
      { name: "Interviewer", time: "00:05", text: "How would you handle a deadline when the requirements change?" },
    ],
    steps: ["Listen", "Auto-reply", "Compare"],
    guide: [
      "Start listening to see the interview in the private overlay.",
      "The transcript appears as the interviewer speaks.",
      "CloakView detected a question and is preparing a suggestion automatically.",
      "See what changes when you switch to the shared screen.",
      "The shared view hides the simulated CloakView windows. Switch back whenever you like.",
    ],
    start: "Start listening",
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
    disclosure: "Interactive illustration using fictional participants, scripted transcript and prewritten replies. No real audio, camera, screen capture, or AI request. Actual capture behavior depends on the desktop app and supported sharing method.",
    launch: "Try CloakView in your browser",
    toolbar:["Listen","Ask","Screen","Notes","History","Settings"],
    titleTranscript:"Live transcript", close:"Close", send:"Send", opacity:"Overlay opacity",
    optional:"Illustrative control; no data entered or saved in this demo.",
    panels:["Uses selected screen content for assistance.","New note","Previous sessions","AI provider · OpenAI"],
    noteTitle:"Interview context", noteText:"Keep responses concise and grounded in the conversation.",
    history:"Today · Interview / product team",
    screen:"Sample screen content",
    settings:"Reply delay",
  },
  es: {
    eyebrow: "SANDBOX INTERACTIVO · 30 S",
    heading: "Tu reunión. Tu ventaja.",
    intro: "Entra en una entrevista ficticia. Inicia la escucha, observa cómo CloakView sugiere una respuesta automáticamente al detectar la pregunta y compara tu vista con la pantalla compartida.",
    privacy: "Sin cuenta · Sin API key · Sin descarga",
    simulated: "ENTREVISTA SIMULADA",
    planned: "Concepto de interfaz para Windows · versión aún no disponible",
    meeting: "Entrevista / equipo de producto",
    interviewer: "Entrevistador",
    candidate: "Tú",
    waiting: "Inicia la escucha para ver la transcripción aquí.",
    listening: "Escuchando…",
    ready: "Pregunta detectada · preparando sugerencia",
    thinking: "Pensando…",
    askEmpty: "Las sugerencias aparecerán aquí.",
    askPlaceholder: "Pregunta algo sobre la conversación…",
    heard: "Dijeron",
    answerTitle: "Sugerencia",
    answer: ["Primero confirmaría qué cambió e identificaría los requisitos críticos.", " Después revisaría el calendario con el equipo y propondría un orden claro de prioridades.", " Comunicaría las alternativas a tiempo para acordar una fecha realista."],
    transcript: [
      { name: "Entrevistador", time: "00:01", text: "Hablemos de cómo gestionas proyectos." },
      { name: "Tú", time: "00:03", text: "Por supuesto. Me enfoco en las prioridades claras y la comunicación." },
      { name: "Entrevistador", time: "00:05", text: "¿Cómo gestionarías una fecha límite cuando cambian los requisitos?" },
    ],
    steps: ["Escuchar", "Respuesta auto.", "Comparar"],
    guide: [
      "Inicia la escucha para ver la entrevista en tu ventana privada.",
      "La transcripción aparece mientras habla el entrevistador.",
      "CloakView detectó una pregunta y está preparando una sugerencia automáticamente.",
      "Descubre qué cambia al pasar a la pantalla compartida.",
      "La vista compartida oculta las ventanas simuladas de CloakView. Puedes volver a tu vista cuando quieras.",
    ],
    start: "Iniciar escucha",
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
    disclosure: "Ilustración interactiva con participantes ficticios, transcripción preparada y respuestas preescritas. No utiliza audio, cámara, captura de pantalla ni IA real. El comportamiento real de captura depende de la app de escritorio y del método de compartir compatible.",
    launch: "Prueba CloakView en tu navegador",
    toolbar:["Escuchar","Preguntar","Pantalla","Notas","Historial","Ajustes"],
    titleTranscript:"Transcripción en vivo", close:"Cerrar", send:"Enviar", opacity:"Opacidad de la ventana",
    optional:"Control ilustrativo; no se introducen ni guardan datos en esta demo.",
    panels:["Utiliza contenido de pantalla seleccionado para ayudar.","Nueva nota","Sesiones anteriores","Proveedor de IA · OpenAI"],
    noteTitle:"Contexto de entrevista", noteText:"Mantener las respuestas concisas y basadas en la conversación.",
    history:"Hoy · Entrevista / equipo de producto",
    screen:"Contenido de pantalla de ejemplo",
    settings:"Demora de respuesta",
  },
} as const;
