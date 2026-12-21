import { useState } from 'react'
import { ArrowRight, Diamond } from './Icons.jsx'
import { appointmentSteps, photo } from '../data.js'

export default function Appointments() {
  const [booked, setBooked] = useState(false)

  if (booked) {
    return (
      <section className="section appointments" id="appointments">
        <div className="container appointments-grid">
          <div className="appointments-copy" data-reveal-group>
            <h2 className="display" data-reveal-item>Appointment booked.</h2>
            <p className="appointments-lead" data-reveal-item>
              Thank you. We will confirm your Paris atelier fitting within
              one working day.
            </p>
            <button
              className="btn btn-outline"
              onClick={() => setBooked(false)}
              data-reveal-item
            >
              Book another
            </button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section appointments" id="appointments">
      <div className="container appointments-grid">
        <div className="appointments-copy" data-reveal-group>
          <h2 className="display" data-reveal-item>
            Try the rings on,
            <br />
            with time to decide.
          </h2>
          <p className="appointments-lead" data-reveal-item>
            Book forty-five minutes at the Paris atelier, or meet us over video. We will prepare a
            shortlist in your size and answer questions about stones, settings and budget.
          </p>

          <ol className="appointment-steps">
            {appointmentSteps.map((step) => (
              <li key={step.title} data-reveal-item>
                <Diamond size={14} />
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="appointments-actions" data-reveal-item>
            <a
              className="btn btn-brass"
              href="mailto:atelier@aurelia.example?subject=Atelier%20appointment"
              onClick={() => setBooked(true)}
            >
              Book an appointment
              <ArrowRight size={15} />
            </a>
            <a className="text-link" href="mailto:atelier@aurelia.example">
              Email the atelier
            </a>
          </div>
          <p className="appointments-note" data-reveal-item>
            Appointments are free. Engraving and the first resizing are included with every piece.
          </p>
        </div>

        <figure className="appointments-media" data-reveal>
          <img
            draggable="false"
            src={photo('hands', 1000)}
            alt="Hands wearing gold rings and a bracelet at an atelier fitting"
            loading="lazy"
          />
          <figcaption>A fitting at the rue de la Paix atelier.</figcaption>
        </figure>
      </div>
    </section>
  )
}
