import { useState } from 'react'
import { ArrowRight, Bag, Check, Heart } from './Icons.jsx'
import { products } from '../data.js'
import { goTo } from '../router.js'
import { useCart } from '../store.jsx'

export default function Products() {
  const [addedSlug, setAddedSlug] = useState('')
  const [saved, setSaved] = useState([])
  const { add } = useCart()

  const addToBag = (slug) => {
    add(slug)
    setAddedSlug(slug)
    window.setTimeout(() => setAddedSlug(''), 1500)
  }

  const toggleSaved = (slug) => {
    setSaved((current) => current.includes(slug)
      ? current.filter((savedSlug) => savedSlug !== slug)
      : [...current, slug])
  }

  return (
    <section className="section pieces" id="pieces">
      <div className="container">
        <div className="shop-heading" data-reveal>
          <div>
            <p className="eyebrow">The Aurélia collection</p>
            <h2 className="display">Made to be kept.</h2>
          </div>
          <p>Considered forms, precious details, and pieces to wear your way. Discover the collection, made slowly in our Paris atelier.</p>
        </div>

        <div className="shop-toolbar" data-reveal>
          <p><span>{String(products.length).padStart(2, '0')}</span> considered pieces</p>
          <button type="button" className="shop-sort" onClick={() => goTo('#collections')}>
            Explore collections <ArrowRight size={14} />
          </button>
        </div>

        <div className="product-grid" data-reveal-group>
          {products.map((product) => (
            <article className="shop-card" key={product.slug} data-reveal-item>
              <div className="shop-card-media">
                <button
                  type="button"
                  className="shop-card-image-button"
                  onClick={() => goTo(`/product/${product.slug}`)}
                  aria-label={`View ${product.name}`}
                >
                  <img src={product.image} alt={product.alt} loading="lazy" />
                </button>
                <span className="shop-card-badge">{product.note}</span>
                <button
                  type="button"
                  className={`shop-wishlist${saved.includes(product.slug) ? ' is-saved' : ''}`}
                  onClick={() => toggleSaved(product.slug)}
                  aria-label={saved.includes(product.slug) ? `Remove ${product.name} from saved pieces` : `Save ${product.name}`}
                  aria-pressed={saved.includes(product.slug)}
                >
                  <Heart size={17} />
                </button>
                <button
                  type="button"
                  className={`shop-quick-add${addedSlug === product.slug ? ' is-added' : ''}`}
                  onClick={() => addToBag(product.slug)}
                >
                  {addedSlug === product.slug ? <><Check size={15} /> Added to bag</> : <><Bag size={15} /> Quick add</>}
                </button>
              </div>
              <div className="shop-card-info">
                <div className="shop-card-copy">
                  <p className="shop-card-category">{product.category}</p>
                  <button type="button" className="shop-card-name" onClick={() => goTo(`/product/${product.slug}`)}>
                    {product.name}
                  </button>
                </div>
                <span className="shop-card-price">{product.price}</span>
              </div>
              <p className="shop-card-note">Hand-finished in our Paris atelier</p>
            </article>
          ))}
        </div>

        <div className="shop-assurance" data-reveal>
          <span>Complimentary delivery over $500</span>
          <span aria-hidden="true">✳</span>
          <span>Lifetime care, always</span>
          <span aria-hidden="true">✳</span>
          <button type="button" onClick={() => goTo('#appointments')}>Visit the atelier <ArrowRight size={13} /></button>
        </div>
          </div>
    </section>
  )
}
