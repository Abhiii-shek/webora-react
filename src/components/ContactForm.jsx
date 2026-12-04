import { services } from '../data.jsx'

// A normal form post: the browser goes to FormSubmit, then returns here
const ACTION = 'https://formsubmit.co/rajbhar.abhishek84912@gmail.com'

export default function ContactForm() {
  const sent = new URLSearchParams(window.location.search).has('sent')
  const next = `${window.location.origin}${window.location.pathname}?sent=1#start`

  return (
    <section className="s brief" id="start">
      <div><h2>Let&apos;s make <em>yours.</em></h2><p>Tell us what you need and how to reach you.</p></div>
      <div>
        <form action={ACTION} method="POST">
          <input type="hidden" name="_subject" value="New Webora Studios enquiry" />
          <input type="hidden" name="_next" value={next} />
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" hidden />
          <label>Your name<input name="name" maxLength={120} required /></label>
          <label>Your email<input type="email" name="email" maxLength={120} required /></label>
          <label>Website type
            <select name="website_type">{services.map((s) => <option key={s.name}>{s.name}</option>)}</select>
          </label>
          <label>What should it do?<textarea name="message" rows={3} maxLength={2000} required /></label>
          <div><button className="btn mag">Send enquiry</button></div>
          {sent && <p role="status">Thanks, your enquiry was submitted. We will reply by email.</p>}
        </form>
      </div>
    </section>
  )
}
