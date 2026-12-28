"use client";

import { useEffect, useReducer, useId, useRef } from "react";
import Image from "next/image";
import type { Locale } from "@/site.config";
import { initialSandbox, sandboxReducer, sandboxCopy, transcriptTiming } from "@/lib/sandbox-demo";
import styles from "./meeting-sandbox.module.css";

function Arrow() {
  return <svg className={styles.arrow} width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function MeetingSandbox({ locale, windows = false }: { locale: Locale; windows?: boolean }) {
  const [state, dispatch] = useReducer(sandboxReducer, initialSandbox);
  const { phase, lines, shared, compared } = state;
  const copy = sandboxCopy[locale];
  const heading = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const step = phase === "idle" || phase === "listening" ? 0 : phase === "ready" ? 1 : 2;
  const guide = phase === "idle" ? 0 : phase === "listening" ? 1 : phase === "ready" ? 2 : compared ? 4 : 3;

  useEffect(() => {
    if (phase !== "listening") return;
    const timers = transcriptTiming.map(delay => window.setTimeout(() => dispatch({ type: "tick" }), delay));
    return () => timers.forEach(timer => window.clearTimeout(timer));
  }, [phase]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      section.dataset.inView = String(entry.isIntersecting);
    });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="sandbox" className={styles.section} aria-labelledby={heading}>
      <div className={styles.inner}>
        <header className={styles.heading}>
          <div>
            <p className={styles.eyebrow}><i aria-hidden="true" />{copy.eyebrow}</p>
            <h2 id={heading} className="font-display">{copy.heading}</h2>
          </div>
          <div><p>{copy.intro}</p><p className={styles.privacy}>{copy.privacy}</p></div>
        </header>
        {windows && <p className={styles.platform}>{copy.planned}</p>}
        <div className={styles.console}>
          <div className={styles.consoleTop}>
            <div className={styles.session}><span aria-hidden="true" className={styles.lights}><i/><i/><i/></span><span>{copy.meeting}</span></div>
            <span className={styles.badge}><i aria-hidden="true" />{copy.simulated}</span>
          </div>
          <div className={styles.workflow}>
            <ol className={styles.steps} aria-label={locale === "es" ? "Pasos de la demo" : "Demo steps"}>
              {copy.steps.map((label, i) => <li key={label} data-active={step === i} data-done={step > i || compared} aria-current={step === i ? "step" : undefined}><span>{step > i || compared ? "✓" : `0${i+1}`}</span>{label}</li>)}
            </ol>
            <div className={styles.switcher}>
              <button type="button" aria-pressed={!shared} onClick={() => dispatch({type:"private"})}>{copy.yourView}</button>
              <button type="button" aria-pressed={shared} disabled={phase !== "answered"} onClick={() => dispatch({type:"share"})}>{copy.sharedView}</button>
            </div>
          </div>
          <div className={styles.stage} data-shared={shared}>
            <div className={styles.meeting}>
              <div className={styles.slide}>
                <div className={styles.slideTop}><span>PRODUCT / 04</span><span>01 / 03</span></div>
                <div className={styles.slideVisual} aria-hidden="true"><div><span>01</span><i/></div><div><span>02</span><i/></div><div><span>03</span><i/></div><strong>02<span>/03</span></strong></div>
                <div className={styles.slideBody}>
                  <span className={styles.slideMark} aria-hidden="true"><i/><i/><i/></span>
                  <h3>{copy.slide}</h3>
                  <p>{copy.slideSub}</p>
                  <div className={styles.taskList}>{copy.tasks.map((task,i) => <div key={task}><span><i data-tone={i}/>{task}</span><small>{copy.statuses[i]}</small></div>)}</div>
                </div>
              </div>
              <div className={styles.people} aria-label={locale === "es" ? "Participantes ficticios" : "Fictional participants"}>
                {["Alex Morgan", "Jamie Lee"].map((name,i) => <div className={styles.person} key={name} data-speaking={!shared && lines > 0 && lines < 3 && (lines-1) === i}><div aria-hidden="true" className={styles.avatar} data-avatar={i}>{i === 0 ? "AM" : "JL"}</div><span>{name}</span><small>{copy.recording}</small></div>)}
              </div>
            </div>
            <div className={styles.overlaySlot}>
              {!shared ? <div className={styles.overlay}>
                <div className={styles.overlayTop}><Image src="/wordmark.svg" alt="CloakView" width={150} height={49} unoptimized/><span><i aria-hidden="true"/>{copy.privateOverlay}</span></div>
                <div className={styles.overlayTabs}><span data-active={phase !== "answered"}>◉ &nbsp; Listen</span><span data-active={phase === "answered"}>✦ &nbsp; Ask</span></div>
                <div className={styles.transcript} role="log" aria-live="polite" aria-label={locale === "es" ? "Transcripción ficticia" : "Fictional transcript"}>
                  {lines === 0 ? <p className={styles.empty}>{phase === "idle" ? copy.waiting : copy.listening}</p> : copy.transcript.slice(0, lines).map((line,i) => <div key={line.time} className={styles.line} data-question={i === 2}><div><strong>{line.name}</strong><small>{line.time}</small></div><p>{line.text}</p></div>)}
                </div>
                {phase === "answered" ? <div className={styles.answer} role="status"><strong>✦ &nbsp;{copy.answerTitle}</strong><p>{copy.answer}</p></div> : <div className={styles.wave} data-active={phase==="listening"} aria-hidden="true">{Array.from({length:32},(_,i)=><i key={i} style={{height:`${5+(i*17%22)}px`,animationDelay:`${-i*.09}s`}} />)}</div>}
                <div className={styles.overlayFoot}><span>● &nbsp; DEMO</span><span>{phase === "ready" ? copy.ready : phase === "listening" ? copy.listening : copy.privateOverlay}</span></div>
              </div> : <div className={styles.sharedNotice} role="status"><span aria-hidden="true">◉</span>{copy.noOverlay}</div>}
            </div>
          </div>
          <div className={styles.bottom}>
            <div className={styles.guide}><p role="status"><span>{compared ? copy.complete : `${step+1} / 3`}</span>{copy.guide[guide]}</p></div>
            <div className={styles.controls}>
              {phase === "idle" ? <button className={styles.primary} onClick={() => dispatch({type:"start"})}>▷ &nbsp;{copy.start}</button> :
                phase === "listening" ? <button className={styles.primary} aria-disabled="true">{copy.listening}</button> :
                phase === "ready" ? <button className={styles.primary} onClick={() => dispatch({type:"ask"})}>✦ &nbsp;{copy.ask}</button> :
                <button className={styles.primary} onClick={() => dispatch({type:shared?"private":"share"})}>{shared ? copy.back : copy.compare} <Arrow /></button>}
              {phase !== "idle" && <button className={styles.secondary} onClick={() => dispatch({type:"reset"})}>↻ &nbsp;{copy.again}</button>}
            </div>
          </div>
        </div>
        <div className={styles.finePrint}><p>{copy.disclosure}</p><a className={styles.platformLink} href={windows ? "#windows-beta" : locale === "es" ? "/es/download" : "/download"}>{windows ? copy.windows : copy.mac} <Arrow /></a></div>
      </div>
    </section>
  );
}
