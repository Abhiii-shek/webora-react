import { useState } from 'react'
import { services } from '../data.jsx'

// FormSubmit delivers enquiries to this address
const ENDPOINT = 'https://formsubmit.co/ajax/rajbhar.abhishek84912@gmail.com'
const empty = { name: '', email: '', website_type: services[0].name, message: '', _honey: '' }

export default function ContactForm() {
  const [form, setForm] = useState(empty)
  const [status, setStatus] = useState('')
  const [brief, setBrief] = useState('')
  const [sending, setSending] = useState(false)
  const [copyLabel, setCopyLabel] = useState('Copy brief')

  const bind = (name) => ({ name, value: form[name], onChange: (e) => setForm({ ...form, [name]: e.target.value }) })

  async function submit(e) {
    e.preventDefault()
    const data = { ...form, name: form.name.trim(), message: form.message.trim() }
    if (!data.name || !data.message) return setStatus('Please enter your name and what you need.')

    setSending(true)
    setBrief('')
    setStatus('Sending...')
    const stop = new AbortController()
    const timer = setTimeout(() => stop.abort(), 15000)
    let why = 'the form service could not be reached from this page'
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        signal: stop.signal,
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ _subject: 'New Webora Studios enquiry', ...data }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || String(json.success) !== 'true') {
        why = json.message || `error ${res.status}`
        throw new Error(why)
      }
      setForm(empty)
      setStatus('Enquiry sent. We will reply by email.')
    } catch {
      setStatus(`Not sent: ${why}. Please try again, or copy your brief below.`)
      setBrief(`Project brief for Webora Studios\nName: ${data.name}\nEmail: ${data.email}\nWebsite type: ${data.website_type}\nNeeds: ${data.message}`)
      setCopyLabel('Copy brief')
    } finally {
      clearTimeout(timer)
      setSending(false)
    }
  }

  const copy = () => navigator.clipboard.writeText(brief)
    .then(() => setCopyLabel('Copied'))
    .catch(() => setCopyLabel('Select the text and copy it'))

  return (
    <section className="s brief" id="start">
      <div><h2>Let&apos;s make <em>yours.</em></h2><p>Tell us what you need and how to reach you.</p></div>
      <div>
        <form onSubmit={submit}>
          <input type="text" {...bind('_honey')} tabIndex={-1} autoComplete="off" hidden />
          <label>Your name<input {...bind('name')} maxLength={120} required /></label>
          <label>Your email<input type="email" {...bind('email')} maxLength={120} required /></label>
          <label>Website type
            <select {...bind('website_type')}>{services.map((s) => <option key={s.name}>{s.name}</option>)}</select>
          </label>
          <label>What should it do?<textarea rows={3} {...bind('message')} maxLength={2000} required /></label>
          <div><button className="btn mag" disabled={sending}>Send enquiry</button></div>
          <p role="status">{status}</p>
        </form>
        {brief && (
          <div>
            <div id="out">{brief}</div>
            <button type="button" className="btn line" onClick={copy}>{copyLabel}</button>
          </div>
        )}
      </div>
    </section>
  )
}
