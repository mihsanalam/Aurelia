import { ArrowRight } from './Icons.jsx'
import { collections } from '../data.js'

export default function Collections() {
  return (
    <section className="section collections" id="collections">
      <div className="container">
        <div className="section-head" data-reveal>
          <h2 className="display">Start with the ring.</h2>
          <a className="text-link" href="#pieces">
            Browse all pieces
            <ArrowRight size={14} />
          </a>
        </div>

        <div className="collection-grid" data-reveal-group>
          {collections.map((collection) => (
            <a
              className={`collection${collection.feature ? ' collection-feature' : ''}`}
              href={collection.href}
              key={collection.name}
              data-reveal-item
            >
              <div className="collection-media">
                  <img draggable="false" src={collection.image} alt={collection.alt} loading="lazy" />
              </div>
              <div className="collection-text">
                <h3>{collection.name}</h3>
                <p>{collection.blurb}</p>
                <span className="inline-link">
                  Shop {collection.name.toLowerCase()}
                  <ArrowRight size={13} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
