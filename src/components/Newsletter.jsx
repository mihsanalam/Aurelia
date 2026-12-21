import { useState } from 'react'
import { ArrowRight } from './Icons.jsx'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  const submit = (event) => {
    event.preventDefault()
    if (!email.trim() || !EMAIL_REGEX.test(email)) return
    setSubmitting(true)
    window.setTimeout(() => {
      setSubmitting(false)
      setSent(true)
      setEmail('')
    }, 600)
  }

  return (
    <section className="newsletter" id="letter">
      <div className="container newsletter-inner" data-reveal>
        <div className="newsletter-copy">
          <h2 className="display">The Aurélia letter.</h2>
          <p>New pieces, private viewings and notes from the atelier, once a month.</p>
        </div>

        <div className="newsletter-form-wrap">
          <form className="newsletter-form" onSubmit={submit}>
            <label className="sr-only" htmlFor="letter-email">
              Email address
            </label>
            <input
              id="letter-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Your email address"
              required
            />
            <button
              className="btn btn-brass"
              type="submit"
              disabled={sent || submitting}
            >
              {submitting ? 'Subscribing...' : sent ? 'Subscribed' : 'Subscribe'}
              {!sent && !submitting && <ArrowRight size={15} />}
            </button>
          </form>
          <p className="newsletter-note" role="status" aria-live="polite">
            {sent
              ? 'Thank you. You are on the list.'
              : 'We only use your address to send the letter. Unsubscribe at any time.'}
          </p>
        </div>
      </div>
    </section>
  )
}
