import { useEffect, useRef, useState } from 'react'
import { services } from '../data.jsx'

const ENDPOINT = 'https://api.web3forms.com/submit'
// Web3Forms access keys are meant to be used in browser code
const ACCESS_KEY = 'ad390547-9123-44f0-a813-aafce7564267'
const TIMEOUT_MS = 15000

export default function ContactForm() {
  const [sending, setSending] = useState(false)
  const [result, setResult] = useState(null)
  const dialog = useRef(null)

  useEffect(() => {
    if (result && !dialog.current.open) dialog.current.showModal()
  }, [result])

  async function submit(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    data.name = data.name.trim()
    data.message = data.message.trim()
    if (!data.name || !data.message) {
      setResult({ title: 'Details missing', text: 'Please enter your name and what you need.' })
      return
    }

    setSending(true)
    const stop = new AbortController()
    const timer = setTimeout(() => stop.abort(), TIMEOUT_MS)
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        signal: stop.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: ACCESS_KEY, subject: 'New Webora Studios enquiry', ...data }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || !json.success) {
        throw new Error(json.message || json.body?.message || `The form service returned error ${res.status}.`)
      }
      form.reset()
      setResult({ title: 'Enquiry sent', text: 'Thanks. We will reply by email.' })
    } catch (err) {
      let text = err.message
      if (err.name === 'AbortError') text = 'The form service took too long to reply.'
      else if (err instanceof TypeError) text = 'The form service could not be reached. Check your connection.'
      setResult({ title: 'Enquiry not sent', text: `${text} Your details are still in the form, so you can try again.` })
    } finally {
      clearTimeout(timer)
      setSending(false)
    }
  }

  return (
    <section className="s brief" id="start">
      <div><h2>Let&apos;s make <em>yours.</em></h2><p>Tell us what you need and how to reach you.</p></div>
      <div>
        <form onSubmit={submit}>
          <input type="checkbox" name="botcheck" tabIndex={-1} aria-hidden="true" hidden />
          <label>Your name<input name="name" maxLength={120} required /></label>
          <label>Your email<input type="email" name="email" maxLength={120} required /></label>
          <label>Website type
            <select name="website_type">{services.map((s) => <option key={s.name}>{s.name}</option>)}</select>
          </label>
          <label>What should it do?<textarea name="message" rows={3} maxLength={2000} required /></label>
          <div><button className="btn mag" disabled={sending}>{sending ? 'Sending...' : 'Send enquiry'}</button></div>
        </form>
        <dialog ref={dialog} className="popup" aria-labelledby="popup-title" onClose={() => setResult(null)}>
          <h3 id="popup-title">{result?.title}</h3>
          <p>{result?.text}</p>
          <form method="dialog"><button className="btn">Close</button></form>
        </dialog>
      </div>
    </section>
  )
}
