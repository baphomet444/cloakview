"use client";

import { useEffect, useReducer, useId, useRef, useState } from "react";
import type { Locale } from "@/site.config";
import { initialSandbox, sandboxReducer, sandboxCopy, transcriptTiming, answerDelay, answerTiming } from "@/lib/sandbox-demo";
import styles from "./meeting-sandbox.module.css";

function Arrow() {
  return <svg className={styles.arrow} width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>;
}

export function MeetingSandbox({ locale, windows = false }: { locale: Locale; windows?: boolean }) {
  const [state, dispatch] = useReducer(sandboxReducer, initialSandbox);
  const { phase, lines, shared, compared, answerChunks } = state;
  const [opacity,setOpacity] = useState(90);
  const [listenOpen,setListenOpen] = useState(true);
  const [askOpen,setAskOpen] = useState(true);
  const [extra,setExtra] = useState<number|null>(null);
  const [hubOpen,setHubOpen] = useState(true);
  const isActive = phase !== "idle";
  function start() { setHubOpen(true);setListenOpen(true);setAskOpen(true);setExtra(null);dispatch({type:"start"}); }
  function reset() { setHubOpen(true);setListenOpen(true);setAskOpen(true);setExtra(null);setOpacity(90);dispatch({type:"reset"}); }
  const copy = sandboxCopy[locale];
  const heading = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const step = phase === "idle" || phase === "listening" ? 0 : phase === "ready" || phase === "streaming" ? 1 : 2;
  const guide = phase === "idle" ? 0 : phase === "listening" ? 1 : phase === "ready" || phase === "streaming" ? 2 : compared ? 4 : 3;

  useEffect(() => {
    if (phase !== "listening") return;
    const timers = transcriptTiming.map(delay => window.setTimeout(() => dispatch({ type: "tick" }), delay));
    return () => timers.forEach(timer => window.clearTimeout(timer));
  }, [phase]);

  useEffect(() => {
    if (phase !== "ready") return;
    const timer = window.setTimeout(() => { setAskOpen(true);setHubOpen(true);dispatch({type:"answer"}); }, answerDelay);
    return () => window.clearTimeout(timer);
  }, [phase]);
  useEffect(() => {
    if (phase !== "streaming") return;
    const timers = answerTiming.map(delay => window.setTimeout(()=>dispatch({type:"answerTick"}),delay));
    return () => timers.forEach(timer=>window.clearTimeout(timer));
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
              <div className={styles.callGrid} aria-label={locale === "es" ? "Participantes ficticios" : "Fictional participants"}>
                {["Alex Morgan",copy.candidate].map((name,i)=><div key={name} className={styles.callTile} data-person={i} data-speaking={phase!=="idle" && (lines === 2 ? i===1 : i===0)}><div className={styles.callPortrait} aria-hidden="true"/><div className={styles.callName}><i/>{i===0?name+" · "+copy.interviewer:name}</div></div>)}
              </div>
              <div className={styles.callControls} aria-hidden="true"><span><svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1M12 19v3M9 22h6"/></svg></span><span><svg viewBox="0 0 24 24"><rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/></svg></span><span><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8m-4-4v4M9 11l3-3 3 3m-3-3v6"/></svg></span><span><svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg></span><span><svg viewBox="0 0 24 24"><path d="M3 14v-2c0-3 18-3 18 0v2l-5 1-1-3H9l-1 3z"/></svg></span></div>
            </div>
            {!shared && hubOpen ? <div className={styles.nativeOverlay} aria-label={copy.privateOverlay} style={{opacity:opacity/100}}>
              <div className={styles.nativeHub}>
                {copy.toolbar.map((label,i)=><button type="button" key={label} aria-pressed={i===0?isActive:undefined} onClick={()=>{if(i===0){if(!isActive)start();else reset();}else if(i===1)setAskOpen(true);else setExtra(i);}}>{label}</button>)}
                <input type="range" min="35" max="100" value={opacity} onChange={e=>setOpacity(Number(e.target.value))} aria-label={copy.opacity}/>
                <button type="button" onClick={()=>setHubOpen(false)}>{copy.close}</button>
              </div>
              <div className={styles.nativeWindows}>
                {listenOpen && <article className={styles.nativeWindow}>
                  <div className={styles.nativeBar}><strong>{copy.titleTranscript}</strong><button type="button" onClick={()=>setListenOpen(false)}>{copy.close}</button></div>
                  <div className={styles.nativeBody} role="log" aria-live="polite" aria-label={copy.titleTranscript}>
                    {lines===0 ? <p className={styles.nativeEmpty}>{phase==="idle"?copy.waiting:copy.listening}</p>:copy.transcript.slice(0,lines).map((line,i)=><p className={styles.nativeLine} data-mine={i===1} key={line.time}><strong>{line.name}:</strong> {line.text}</p>)}
                  </div>
                </article>}
                {askOpen && <article className={styles.nativeWindow}>
                  <div className={styles.nativeBar}><strong>{copy.toolbar[1]}</strong><button type="button" onClick={()=>setAskOpen(false)}>{copy.close}</button></div>
                  <div className={styles.nativeBody} aria-live="polite">
                    {phase==="idle"||phase==="listening"? <p className={styles.nativeEmpty}>{copy.askEmpty}</p>:<>
                      <div className={styles.nativeBlock}><span>{copy.heard}</span><p>{copy.transcript[2].text}</p></div>
                      <div className={styles.nativeBlock}><span>{copy.answerTitle}</span><p data-suggestion="true">{answerChunks===0?copy.thinking:copy.answer.slice(0,answerChunks).join("")}</p></div>
                    </>}
                  </div>
                  <div className={styles.nativeFooter} title={copy.optional}><input placeholder={copy.askPlaceholder} aria-label={copy.askPlaceholder} disabled/><button type="button" disabled>{copy.send}</button></div>
                </article>}
                {extra!==null && <article className={styles.nativeWindow+ " "+styles.extraWindow}>
                  <div className={styles.nativeBar}><strong>{copy.toolbar[extra]}</strong><button type="button" onClick={()=>setExtra(null)}>{copy.close}</button></div>
                  <div className={styles.nativeBody}>
                    <div className={styles.nativeBlock}><span>{copy.panels[extra-2]}</span>{extra===2?<p>{copy.screen}</p>:extra===3?<><p className={styles.fakeField}>{copy.noteTitle}</p><p className={styles.fakeField}>{copy.noteText}</p></>:extra===4?<p>{copy.history}</p>:<><p>OpenAI</p><span>{copy.settings}</span><div className={styles.fakeRange}/></>}</div>
                  </div>
                </article>}
              </div>
            </div>:!shared ? <button className={styles.restore} onClick={()=>setHubOpen(true)}>CloakView ↗</button>:null}
          </div>
          <div className={styles.bottom}>
            <div className={styles.guide}><p role="status"><span>{compared ? copy.complete : `${step+1} / 3`}</span>{copy.guide[guide]}</p></div>
            <div className={styles.controls}>
              {phase === "idle" ? <button className={styles.primary} onClick={start}>▷ &nbsp;{copy.start}</button> :
                phase === "listening" || phase === "ready" || phase === "streaming" ? <button className={styles.primary} aria-disabled="true">{phase==="listening"?copy.listening:copy.ready}</button> :
                <button className={styles.primary} onClick={() => dispatch({type:shared?"private":"share"})}>{shared ? copy.back : copy.compare} <Arrow /></button>}
              {phase !== "idle" && <button className={styles.secondary} onClick={reset}>↻ &nbsp;{copy.again}</button>}
            </div>
          </div>
        </div>
        <div className={styles.finePrint}><p>{copy.disclosure}</p><a className={styles.platformLink} href={windows ? "#windows-beta" : locale === "es" ? "/es/download" : "/download"}>{windows ? copy.windows : copy.mac} <Arrow /></a></div>
      </div>
    </section>
  );
}
