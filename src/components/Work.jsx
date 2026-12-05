import { useEffect, useRef, useState } from 'react'
import { projects } from '../projects.js'

const devices = { Desktop: 1280, Tablet: 768, Phone: 390 }

// Shows the real site inside the page, scaled to fit the chosen screen size
function Viewer({ project, onClose }) {
  const dialog = useRef(null)
  const stage = useRef(null)
  const [device, setDevice] = useState(() => (window.innerWidth < 700 ? 'Phone' : 'Desktop'))
  const [box, setBox] = useState({ w: 0, h: 0 })
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    dialog.current.showModal()
    document.documentElement.style.overflow = 'hidden'
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(stage.current)
    return () => { ro.disconnect(); document.documentElement.style.overflow = '' }
  }, [])

  const width = devices[device]
  const scale = Math.min(1, box.w / width) || 1

  return (
    <dialog ref={dialog} className="viewer" onClose={onClose} aria-label={`${project.name} live preview`}>
      <div className="viewer-bar">
        <strong>{project.name}</strong>
        <div className="viewer-tabs" role="group" aria-label="Screen size">
          {Object.keys(devices).map((d) => (
            <button key={d} type="button" aria-pressed={d === device} onClick={() => setDevice(d)}>{d}</button>
          ))}
        </div>
        <a href={project.url} target="_blank" rel="noreferrer">Open site ↗</a>
        <button type="button" onClick={() => dialog.current.close()}>Close ✕</button>
      </div>
      <div className="viewer-stage" ref={stage}>
        <div className="viewer-screen" style={{ width: width * scale }}>
          {!loaded && <p>Loading the live site… If it stays blank, use “Open site”.</p>}
          <iframe
            src={project.url}
            title={project.name}
            onLoad={() => setLoaded(true)}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            style={{ width, height: box.h / scale, transform: `scale(${scale})` }}
          />
        </div>
      </div>
    </dialog>
  )
}

function tilt(e) {
  if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--x', (e.clientX - r.left) / r.width - 0.5)
  el.style.setProperty('--y', (e.clientY - r.top) / r.height - 0.5)
}
const rest = (e) => { e.currentTarget.style.setProperty('--x', 0); e.currentTarget.style.setProperty('--y', 0) }

// Real screenshots in a laptop and phone; a type poster until screenshots are added
function Devices({ p }) {
  if (!p.shot) {
    return <span className="laptop poster"><b>{p.tagline}</b><small>{p.name}</small></span>
  }
  return (
    <>
      <span className="laptop"><span className="dots"><i /><i /><i /></span><img src={`./work/${p.shot}-d.webp`} alt="" width="1440" height="900" loading="lazy" /></span>
      <span className="phone"><img src={`./work/${p.shot}-m.webp`} alt="" width="390" height="844" loading="lazy" /></span>
    </>
  )
}

export default function Work() {
  const [open, setOpen] = useState(null)
  return (
    <section className="work" id="portfolio">
      <div className="w work-head">
        <h2 className="rv">Selected <em>work.</em></h2>
        <p>Open any project and try the real website without leaving this page.</p>
      </div>
      {projects.map((p, i) => (
        <article className="case" key={p.url} style={{ '--bg2': p.bg, '--ink': p.ink, '--acc': p.accent, '--n': i }}>
          <span className="giant" aria-hidden="true">{p.word}</span>
          <div className="case-in w">
            <div className="case-text">
              <p className="kind">{p.kind}</p>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <ul aria-label={p.stackLabel}>{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
              <button type="button" className="try" onClick={() => setOpen(p)}>Try it live →</button>
            </div>
            <button type="button" className="stage" onClick={() => setOpen(p)} onPointerMove={tilt} onPointerLeave={rest} aria-label={`Preview ${p.name}`}>
              <Devices p={p} />
            </button>
          </div>
        </article>
      ))}
      {open && <Viewer project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
