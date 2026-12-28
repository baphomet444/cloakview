"use client";

import { useId, useRef, useState } from "react";
import type { Locale } from "@/site.config";

const modes = ["Listen", "Ask", "Screen", "Notes", "History", "Settings"] as const;
const icons = ["◉", "✦", "▣", "≡", "◷", "⚙"];
const copy = {
  en: {
    label: "Inside CloakView", title: "One window. Six ways to stay focused.",
    subtitle: "Explore the workspace before you download. Select any panel below.",
    planned: "Explore the planned Windows interface. Features shown are illustrative.",
    demo: "Interactive illustration · sample data only", pro: "PRO", free: "FREE", tabLabel: "Explore features",
    panels: [
      { title: "Hear every detail.", desc: "Follow live system-audio transcription in the Listen panel.", rows: ["Alex · Can we review the current plan?", "Jamie · Yes, let’s start with delivery dates.", "Alex · We can confirm those this afternoon."] },
      { title: "Find the right words.", desc: "Ask a follow-up using the conversation as context.", rows: ["Question · What are the next steps?", "Suggested reply · Confirm the owners, review the schedule, and agree on the next check-in."] },
      { title: "Understand what’s on screen.", desc: "Screen Assistant uses the selected screen content to help explain a question or task.", rows: ["Sample task · Compare two delivery timelines.", "Suggested approach · Identify dependencies, verify the dates, then summarize the tradeoffs."] },
      { title: "Bring your own context.", desc: "Use Notes to provide your own goals, terminology and background for more relevant suggestions.", rows: ["Meeting goal · Agree on the project scope", "Context · Confirm requirements before committing", "Preference · Keep responses concise"] },
      { title: "Pick up where you left off.", desc: "Find previous conversations in your local meeting history and search across them with Pro.", rows: ["Today · Design review", "Yesterday · Project kickoff", "Last week · Planning session"] },
      { title: "Make it yours.", desc: "Configure your own API key and preferred shortcuts in the app.", rows: ["OpenAI API key · •••••••••••• (sample)", "Language · English / Español", "Overlay · Configurable shortcuts"] },
    ],
  },
  es: {
    label: "Dentro de CloakView", title: "Una ventana. Seis formas de mantener el foco.",
    subtitle: "Explora el espacio de trabajo antes de descargar. Selecciona cualquier panel.",
    planned: "Explora la interfaz prevista para Windows. Las funciones se muestran a modo ilustrativo.",
    demo: "Demostración interactiva · datos de ejemplo", pro: "PRO", free: "GRATIS", tabLabel: "Explorar funciones",
    panels: [
      { title: "Escucha cada detalle.", desc: "Sigue la transcripción en vivo del audio del sistema en Listen.", rows: ["Alex · ¿Podemos revisar el plan actual?", "Jamie · Sí, empecemos por las fechas de entrega.", "Alex · Podemos confirmarlas esta tarde."] },
      { title: "Encuentra las palabras adecuadas.", desc: "Haz una pregunta de seguimiento con el contexto de la conversación.", rows: ["Pregunta · ¿Cuáles son los siguientes pasos?", "Respuesta sugerida · Confirma los responsables, revisa el calendario y acuerda la próxima reunión."] },
      { title: "Comprende lo que ves en pantalla.", desc: "Screen Assistant utiliza el contenido seleccionado en pantalla para explicar una pregunta o tarea.", rows: ["Tarea de ejemplo · Compara dos calendarios de entrega.", "Enfoque sugerido · Identifica las dependencias, verifica las fechas y resume las diferencias."] },
      { title: "Aporta tu propio contexto.", desc: "Usa Notes para incluir tus objetivos, términos y experiencia y obtener sugerencias más relevantes.", rows: ["Objetivo · Acordar el alcance del proyecto", "Contexto · Confirmar requisitos antes de comprometerse", "Preferencia · Respuestas breves"] },
      { title: "Continúa donde lo dejaste.", desc: "Consulta las conversaciones anteriores en tu historial local y búscalas con Pro.", rows: ["Hoy · Revisión de diseño", "Ayer · Inicio del proyecto", "Semana pasada · Sesión de planificación"] },
      { title: "Adáptalo a ti.", desc: "Configura tu propia clave de API y tus atajos preferidos en la aplicación.", rows: ["Clave de OpenAI · •••••••••••• (ejemplo)", "Idioma · English / Español", "Overlay · Atajos configurables"] },
    ],
  },
};

export function ProductTour({ locale, windows = false }: { locale: Locale; windows?: boolean }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const ui = copy[locale];
  const panel = ui.panels[active];
  const pro = active === 2 || active === 3;
  return (
    <section className="cv-tour" aria-labelledby={uid + "-title"}>
      <div className="cv-tour-inner">
        <div className="cv-tour-heading">
          <span className="cv-label">{ui.label} · {windows ? "Windows" : "macOS"}</span>
          <h2 className="font-display" id={uid + "-title"}>{ui.title}</h2>
          <p>{windows ? ui.planned : ui.subtitle}</p>
        </div>
        <div className="cv-tour-rail">
          <div className="cv-tour-tabs" role="tablist" aria-label={ui.tabLabel}>
            {modes.map((mode, i) => <button key={mode} type="button" role="tab" id={uid + "-tab-" + i} aria-selected={active === i} aria-controls={uid + "-panel"} tabIndex={active === i ? 0 : -1} ref={el => { tabs.current[i] = el; }} onClick={() => setActive(i)} onKeyDown={event => {
              const next = event.key === "ArrowRight" || event.key === "ArrowDown" ? (i + 1) % modes.length : event.key === "ArrowLeft" || event.key === "ArrowUp" ? (i + modes.length - 1) % modes.length : event.key === "Home" ? 0 : event.key === "End" ? modes.length - 1 : null;
              if (next === null) return;
              event.preventDefault(); setActive(next); tabs.current[next]?.focus();
            }}><span aria-hidden="true">{icons[i]}</span>{mode}<span className="cv-tab-index" aria-hidden="true">0{i + 1}</span></button>)}
          </div>
          <div role="tabpanel" aria-labelledby={uid + "-tab-" + active} id={uid + "-panel"} tabIndex={0} className="cv-tour-panel" key={active}>
            <div className="cv-panel-copy"><span className="cv-panel-num">0{active + 1} / 06 {pro ? `· ${ui.pro}` : ""}</span><h3>{panel.title}</h3><p>{panel.desc}</p></div>
            <div className="cv-panel-demo"><div className="cv-demo-top"><span className="cv-window-lights" aria-hidden="true"><i/><i/><i/></span><span>{modes[active]}</span><span>● DEMO</span></div>
              {active === 0 && <div className="cv-tour-wave" aria-hidden="true">{Array.from({length:36},(_,i)=><i key={i} style={{height: `${9 + i*23%33}px`,animationDelay: `${-i*.12}s`}}/>)}</div>}
              <ul>{panel.rows.map((row,i)=><li key={row}><span aria-hidden="true">{String(i+1).padStart(2,"0")}</span>{row}</li>)}</ul>
              <div className="cv-demo-foot">{ui.demo}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
