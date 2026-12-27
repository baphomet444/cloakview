import Link from "next/link";
import type { Dictionary } from "@/lib/get-dictionary";
import type { Locale } from "@/site.config";
import { DownloadButton } from "@/components/download-button";
import { MeetingPreview } from "@/components/meeting-preview";

export function Hero({dict,locale,windows=false}:{dict:Dictionary["home"]["hero"];locale:Locale;windows?:boolean}) {
  const es=locale==="es";
  const prefix=es?"/es":"";
  return <section className="cv-cover">
    <div className="cv-spread">
      <div className="cv-copy">
        <small>{windows?(es?"Próximamente en Windows":"Coming to Windows"):dict.kicker}</small>
        <h1 className="cv-title">{es?<>El copiloto de<br/> reuniones <em>que solo tú ves.</em></>:<>The Meeting<br/>Copilot <em>Only<br/>You Can See.</em></>}</h1>
        <p>{es?"Transcripciones y respuestas sugeridas en una ventana privada. Ningún bot se une a tu reunión.":"Get live transcripts and suggested replies in a private overlay. No bot joins your meeting."}</p>
        <div className="cv-actions">
          {windows ? <>
            <a className="btn btn-primary" href="#windows-beta">{es?"Unirme a la lista de espera":"Join the Windows waitlist"} →</a>
            <Link href={prefix+"/download"}>{es?"Descargar para Mac":"Get for Mac"} ↗</Link>
          </> : <>
            <DownloadButton label={dict.ctaDownload} soonLabel={dict.ctaSoon}/>
            <Link href={prefix+"/windows"}>{es?"¿Usas Windows?":"On Windows?"} →</Link>
          </>}
        </div>
        <p className="cv-note">{windows?(es?"Registro gratuito. Te avisaremos cuando abra la beta.":"Free to join. Get an email when the beta opens."):dict.platformsNote}</p>
        {!windows && <a className="cv-explore" href="#how-it-works">↓ &nbsp;{dict.ctaHow}</a>}
      </div>
      <MeetingPreview locale={locale} windows={windows}/>
    </div>
  </section>
}
