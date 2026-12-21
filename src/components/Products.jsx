import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ArrowRight, ArrowUpRight } from './Icons.jsx'
import { products } from '../data.js'
import { goTo } from '../router.js'
import { useCart } from '../store.jsx'

export default function Products() {
  const [active, setActive] = useState(0)
  const mediaRef = useRef(null)
  const copyRef = useRef(null)
  const listRef = useRef(null)
  const mountedRef = useRef(false)
  const piece = products[active]

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'ArrowRight') {
        setActive((current) => (current + 1) % products.length)
      }
      if (event.key === 'ArrowLeft') {
        setActive((current) => (current - 1 + products.length) % products.length)
      }
    }
    const el = listRef.current
    if (!el) return
    el.addEventListener('keydown', onKey)
    return () => el.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    if (!mountedRef.current) {
      mountedRef.current = true
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const media = mediaRef.current
    const copy = copyRef.current
    if (!media || !copy) return

    const tl = gsap.timeline()
    tl.fromTo(
      media,
      { clipPath: 'inset(0 0 100% 0)' },
      { clipPath: 'inset(0 0 0% 0)', duration: 0.8, ease: 'power3.out' },
    ).fromTo(copy, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, ease: 'power2.out' }, 0.15)

    return () => tl.kill()
  }, [active])

  return (
    <section className="section pieces" id="pieces">
      <div className="container">
        <div className="pieces-head" data-reveal>
          <h2 className="display">Pieces to keep close.</h2>
          <p>
            A short edit of the rings, chains and earrings our clients ask for most. Choose a piece
            to see it larger. Everything can be resized, engraved or repaired at the atelier.
          </p>
        </div>

        <div className="pieces-layout" data-reveal-group>
          <article className="featured-piece" data-reveal-item>
            <div className="featured-media" ref={mediaRef}>
              <img draggable="false" key={piece.name} src={piece.image} alt={piece.alt} />
            </div>

            <div className="featured-copy" ref={copyRef}>
              <p className="piece-meta">
                {piece.category}
                <span aria-hidden="true">·</span>
                {piece.note}
              </p>
              <h3>{piece.name}</h3>
              <p className="featured-price">{piece.price}</p>
              <p className="featured-desc">{piece.description}</p>
              <div style={{display:'flex',gap:'10px',flexWrap:'wrap'}}>
                <button className="btn btn-brass" onClick={() => goTo(`/product/${piece.slug}`)}>
                  View details <ArrowRight size={15} />
                </button>
                <button className="btn btn-dark" onClick={() => goTo('#appointments')}>
                  Book a viewing
                </button>
              </div>
            </div>
          </article>

          <div
            className="piece-list"
            role="list"
            data-reveal-item
            ref={listRef}
            tabIndex={0}
            aria-label="Choose a piece from the collection"
          >
            {products.map((product, index) => (
              <button
                type="button"
                role="listitem"
                key={product.name}
                className={`piece-row${index === active ? ' is-active' : ''}`}
                onClick={() => setActive(index)}
                aria-pressed={index === active}
              >
                <img draggable="false" className="piece-thumb" src={product.image} alt="" loading="lazy" />
                <span className="piece-row-text">
                  <span className="piece-meta">
                    {product.category}
                    <span aria-hidden="true">·</span>
                    {product.note}
                  </span>
                  <span className="piece-row-name">{product.name}</span>
                </span>
                <span className="piece-row-price">{product.price}</span>
                <ArrowUpRight size={16} className="piece-row-arrow" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
