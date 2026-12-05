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
  const x = (e.clientX - r.left) / r.width - 0.5
  const y = (e.clientY - r.top) / r.height - 0.5
  el.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`
}

export default function Work() {
  const [open, setOpen] = useState(null)
  return (
    <section className="s" id="portfolio">
      <h2 className="rv">Selected <em>work.</em></h2>
      <p>Press a project to try the real website without leaving this page.</p>
      <div className="projects">
        {projects.map((p) => (
          <article className="project rv" key={p.url}>
            <button
              type="button" className="cover" style={{ '--a': p.colors[0], '--b': p.colors[1] }}
              onClick={() => setOpen(p)} onPointerMove={tilt} onPointerLeave={(e) => { e.currentTarget.style.transform = '' }}
              aria-label={`Preview ${p.name}`}
            >
              <span className="cover-win"><i /><i /><i /><b>{p.name}</b><small>{p.tagline}</small></span>
              <span className="cover-cta">Try it live →</span>
            </button>
            <div>
              <p className="kind">{p.kind}</p>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <ul aria-label={p.stackLabel}>{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
      {open && <Viewer project={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
