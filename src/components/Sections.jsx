import { services } from '../data.jsx'

const steps = [
  ['Discover', 'We learn your goals, audience and must-have features.'],
  ['Design', 'You review the layout and visual style before we code.'],
  ['Build', 'We develop it and test on phones, tablets and desktops.'],
  ['Launch', 'We put it live, hand over access and show you how to update it.'],
]

const faqs = [
  ['How long does a website take?', 'It depends on size and features. We give you a timeline with the quote.'],
  ['How much will it cost?', 'Each project is quoted on its pages and features. Send a brief to get an estimate.'],
  ['Will it work on mobile?', 'Yes. Every site is designed for phones as well as larger screens.'],
  ['Can I update it myself?', 'Yes, if you want that. We can set up an editor and walk you through it.'],
]

export function Services() {
  return (
    <section className="s" id="services">
      <h2 className="rv">Whatever you need, <em>built properly.</em></h2>
      <div className="stack" id="stack">
        {services.map((s, i) => (
          <article className="svc" key={s.name} style={{ '--i': i, '--c': s.color, '--t': s.ink }}>
            <div><h3>{s.name}</h3><p>{s.text}</p></div>
            <svg viewBox="0 0 300 200" aria-hidden="true">{s.art}</svg>
          </article>
        ))}
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="s" id="process">
      <h2 className="rv">Four steps to <em>launch.</em></h2>
      <ol>
        {steps.map(([title, text], i) => (
          <li className="rv" key={title}><span>{i + 1}</span><h3>{title}</h3><p>{text}</p></li>
        ))}
      </ol>
    </section>
  )
}

export function Faq() {
  return (
    <section className="s">
      <h2 className="rv">Common <em>questions.</em></h2>
      {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
    </section>
  )
}
