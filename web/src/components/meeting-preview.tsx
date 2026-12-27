"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import type { Locale } from "@/site.config";

const examples = {
  en: [
    ["Project check-in", "Can we still ship on Friday if QA needs another day?", "We can keep Friday if we test checkout first and move the dashboard update to Monday."],
    ["Sales call", "Could we try this with one team before we commit?", "Let’s run a two-week pilot. Which team would give you the most useful feedback?"],
    ["Design review", "How will we know if the new checkout works better?", "Let’s compare completion rates and time to payment against the current checkout."]
  ],
  es: [
    ["Reunión de equipo", "¿Podemos salir el viernes si necesitamos otro día de pruebas?", "Sí, si probamos primero el pago y dejamos la actualización del panel para el lunes."],
    ["Ventas", "¿Podemos probarlo con un equipo antes de decidir?", "Propongo una prueba de dos semanas. ¿Qué equipo nos daría la información más útil?"],
    ["Revisión de diseño", "¿Cómo sabremos si funciona mejor el nuevo proceso de pago?", "Comparemos el porcentaje de compras completadas y el tiempo de pago con la versión actual."]
  ]
};

export function MeetingPreview({ locale, windows = false }: { locale: Locale; windows?: boolean }) {
  const [index, setIndex] = useState(0);
  const [reveal, setReveal] = useState(0);
  const shared = reveal === 100;
  const setShared = (value: boolean) => setReveal(value ? 100 : 0);
  const [replay, setReplay] = useState(0);
  const scene = useRef<HTMLDivElement>(null);
  const es = locale === "es";
  const [title, question, answer] = examples[locale][index];
  function change(delta: number) {
    setShared(false);
    setIndex((index + delta + examples[locale].length) % examples[locale].length);
    setReplay(0);
  }
  return <div className="cv-stage" ref={scene} onPointerMove={event => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--yaw", (14 * (event.clientX - rect.left) / rect.width - 9) + "deg");
    event.currentTarget.style.setProperty("--pitch", (7 - 12 * (event.clientY - rect.top) / rect.height) + "deg");
  }} onPointerLeave={() => {scene.current?.style.removeProperty("--yaw");scene.current?.style.removeProperty("--pitch");}}>
    <div aria-hidden="true" className={windows ? "cv-glass win-pane" : "cv-glass mac-pane"}><i/><i/><i/><i/></div>
    <div className="cv-device">
      <div className="cv-call"><small>{title}</small><div><span>AM</span><span>JL</span></div><small>Alex Morgan · Jamie Lee</small></div>
      <div className="cv-float" style={{clipPath: reveal ? "inset(0 "+reveal+"% 0 0)" : undefined, visibility: shared ? "hidden" : undefined}} key={index+"-"+replay} aria-hidden={shared} aria-live="polite">
        <div><Image src="/wordmark.svg" alt="CloakView — The meeting copilot that only you can see" width={190} height={62} className="cv-demo-mark" unoptimized/><small>● &nbsp; Demo</small></div>
        <div className="cv-wave" aria-hidden="true">{Array.from({length:52},(_,i)=><i key={i} style={{height: (4+(i*17%21))+"px",animationDelay: (-i*.13)+"s"}}/>)}</div>
        <p>“{question}”</p>
        <strong>✦ &nbsp; {es ? "Respuesta sugerida" : "Suggested reply"}</strong>
        <p className={replay ? "cv-type" : ""}>{answer}</p>
      </div>
    </div>
    <div className="cv-switch">
      <button type="button" onClick={()=>change(-1)} aria-label={es?"Anterior":"Previous"}>←</button>
      <span aria-live="polite">0{index+1} / 03 · {title}</span>
      <button type="button" onClick={()=>change(1)} aria-label={es?"Siguiente":"Next"}>→</button>
    </div>
    <div className="cv-views">
      <button type="button" aria-pressed={reveal === 0} onClick={()=>setShared(false)}>{es?"Tu vista":"Your view"}</button>
      <button type="button" aria-pressed={shared} onClick={()=>setShared(true)}>{es?"Vista compartida":"Shared view"}</button>
      <button type="button" onClick={()=>{setShared(false);setReplay(v=>v+1)}}>{es?"↻ Repetir":"↻ Replay"}</button>
    </div>
    <input className="cv-range" type="range" min="0" max="100" value={reveal} onChange={e=>setReveal(Number(e.target.value))} aria-label={es?"Comparar las dos vistas":"Compare meeting views"}/>
    <small>{es?"Simulación de una ventana compartida":"Simulated window sharing"}</small>
  </div>;
}
