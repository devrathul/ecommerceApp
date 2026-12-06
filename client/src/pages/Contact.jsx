import { useState } from 'react'
import api, { getErrorMessage } from '../api/axiosInstance'

const initialForm = { name: '', email: '', subject: '', message: '' }

const Contact = () => {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      const { data } = await api.post('/contact', form)
      setStatus('succeeded')
      setMessage(data.message)
      setForm(initialForm)
    } catch (error) {
      setStatus('failed')
      setMessage(getErrorMessage(error, 'Could not send your message.'))
    }
  }

  return (
    <main className="page-width contact-page">
      <div className="contact-intro">
        <span className="eyebrow">A note to Northstar</span>
        <h1>We’re all ears.</h1>
        <p>Questions, kind words, or a thought about something we could do better? Send us a note.</p>
        <div className="contact-side-note"><span>✳</span><p>We’re a small team, but we read every message.</p></div>
      </div>
      <section className="contact-form-panel">
        <h2>Write us a little something</h2>
        <p className="form-intro">We’ll get back to you as soon as we can.</p>
        {message && <div className={`notice ${status === 'succeeded' ? 'notice-success' : 'notice-error'}`} role={status === 'succeeded' ? 'status' : 'alert'}>{message}</div>}
        <form className="form-stack" onSubmit={handleSubmit}>
          <label className="form-field"><span>Your name</span><input required name="name" autoComplete="name" maxLength="100" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} /></label>
          <label className="form-field"><span>Email address</span><input required type="email" name="email" autoComplete="email" maxLength="254" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} /></label>
          <label className="form-field"><span>Subject</span><input required name="subject" maxLength="160" value={form.subject} onChange={(event) => setForm({ ...form, subject: event.target.value })} /></label>
          <label className="form-field"><span>Your message</span><textarea required name="message" rows="5" maxLength="5000" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} /></label>
          <button className="button button-dark button-wide" type="submit" disabled={status === 'loading'}>{status === 'loading' ? 'Sending…' : 'Send your note'}</button>
        </form>
      </section>
    </main>
  )
}

export default Contact