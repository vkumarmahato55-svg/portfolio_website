import { Section, Socials, me } from './Shared.jsx'
import '../styles/contact.css'
export default function Contact() {
  const send = e => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.target))
    window.location.href = `mailto:${me.email}?subject=${encodeURIComponent(f.subject)}&body=${encodeURIComponent(`${f.message}\n\nFrom: ${f.name} (${f.email})`)}`
  }
  return (
    <Section id="contact" title="Got a project in mind?">
      <div className="contact">
        <div><p>I'm open to internships, collaborations and new opportunities. Let's build something together.</p>
          <p><a href={`mailto:${me.email}`}>{me.email}</a></p><Socials /></div>
        <form onSubmit={send}>
          <label>Name<input name="name" required /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Subject<input name="subject" required /></label>
          <label>Message<textarea name="message" rows="4" required /></label>
          <button className="btn">Open email draft</button>
        </form>
      </div>
    </Section>
  )
}
