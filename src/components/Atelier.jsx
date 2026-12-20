import { ArrowRight } from './Icons.jsx'
import { photo, atelierFacts } from '../data.js'

export default function Atelier() {
  return (
    <section className="section atelier" id="atelier">
      <div className="container atelier-grid">
        <figure className="atelier-media" data-reveal>
          <img draggable="false" src={photo('modelLayers', 1000)} alt="Model wearing two layered gold Aurélia necklaces" loading="lazy" />
          <figcaption>Layered chains from the Luna and Perle pieces, Paris atelier.</figcaption>
        </figure>

        <div className="atelier-copy" data-reveal-group>
          <h2 className="display" data-reveal-item>
            Made by hand,
            <br />
            in one atelier.
          </h2>
          <p data-reveal-item>
            Each ring is cast, set and polished at our workshop in the 2nd arrondissement. We work
            in recycled 18k gold and traceable stones, and we keep a record of every piece so it can
            be repaired or resized for years to come.
          </p>

          <dl className="atelier-facts" data-reveal-item>
            {atelierFacts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>

          <div data-reveal-item>
            <a className="btn btn-brass" href="#pieces">
              Find your ring
              <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
