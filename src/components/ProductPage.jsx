import { useState } from 'react'
import { useCart } from '../store.jsx'
import { goTo } from '../router.js'
import { ArrowRight, Check } from './Icons.jsx'

export default function ProductPage({ product }) {
  const { add } = useCart()
  const [activeImg, setActiveImg] = useState(0)
  const [added, setAdded] = useState(false)
  const [qty, setQty] = useState(1)

  const handleAdd = () => {
    add(product.slug, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="product-page">
      <div className="container">

        {/* Breadcrumb */}
        <nav className="product-breadcrumb" aria-label="Breadcrumb">
          <button onClick={() => goTo('/')}>Home</button>
          <span aria-hidden="true">›</span>
          <button onClick={() => goTo('/#pieces')}>{product.category}</button>
          <span aria-hidden="true">›</span>
          <span>{product.name}</span>
        </nav>

        <div className="product-layout">

          {/* Gallery */}
          <div className="product-gallery">
            <div className="product-main-img">
              <img src={product.gallery[activeImg]} alt={product.alt} />
            </div>
            <div className="product-thumbs">
              {product.gallery.map((src, i) => (
                <button
                  key={i}
                  className={`product-thumb${activeImg === i ? ' is-active' : ''}`}
                  onClick={() => setActiveImg(i)}
                  aria-label={`View image ${i + 1}`}
                >
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div className="product-info">
            {product.note && <span className="product-badge">{product.note}</span>}
            <h1 className="product-name display">{product.name}</h1>
            <p className="product-price">{product.price}</p>
            <p className="product-desc">{product.description}</p>

            <ul className="product-details">
              {product.details.map((d, i) => (
                <li key={i}>
                  <Check size={14} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>

            <div className="product-actions">
              <div className="product-qty">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="qty-val">{qty}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => setQty((q) => Math.min(9, q + 1))}
                  disabled={qty >= 9}
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>
              <button
                className={`btn ${added ? 'btn-dark' : 'btn-brass'} product-add-btn`}
                onClick={handleAdd}
              >
                {added ? (
                  <><Check size={16} /> Added to bag</>
                ) : (
                  'Add to bag'
                )}
              </button>
              <button
                className="btn btn-outline-dark"
                onClick={() => { add(product.slug, qty); goTo('/cart') }}
              >
                Buy now <ArrowRight size={16} />
              </button>
            </div>

            <div className="product-meta-row">
              <span>Free shipping on orders over $500</span>
              <span>·</span>
              <span>Complimentary gift wrapping</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
