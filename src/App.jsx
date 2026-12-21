import { useLayoutEffect, useRef, useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import { useRoute } from './router.js'
import { findProduct } from './data.js'
import { CartProvider } from './store.jsx'

import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Collections from './components/Collections.jsx'
import Products from './components/Products.jsx'
import Atelier from './components/Atelier.jsx'
import Appointments from './components/Appointments.jsx'
import Newsletter from './components/Newsletter.jsx'
import Footer from './components/Footer.jsx'
import ProductPage from './components/ProductPage.jsx'
import CartPage from './components/CartPage.jsx'
import CheckoutPage from './components/CheckoutPage.jsx'

gsap.registerPlugin(ScrollTrigger)

function HomePage() {
  const appRef = useRef(null)

  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.fromTo(el, { y: 32, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out',
          immediateRender: false,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })
      gsap.utils.toArray('[data-reveal-group]').forEach((group) => {
        const items = group.querySelectorAll('[data-reveal-item]')
        if (!items.length) return
        gsap.fromTo(items, { y: 36, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out', stagger: 0.09,
          immediateRender: false,
          scrollTrigger: { trigger: group, start: 'top 84%', once: true },
        })
      })
    }, appRef)
    return () => ctx.revert()
  }, [])

  return (
    <div className="app" ref={appRef}>
      <main>
        <Hero />
        <Collections />
        <Products />
        <Atelier />
        <Appointments />
        <Newsletter />
      </main>
      <Footer />
    </div>
  )
}

export default function App() {
  const path = useRoute()
  const [scrolled, setScrolled] = useState(false)

  const productMatch = path.match(/^\/product\/(.+)$/)
  const product = productMatch ? findProduct(productMatch[1]) : null

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 300)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <CartProvider>
      <Nav />
      {path === '/cart' ? (
        <><CartPage /><Footer /></>
      ) : path === '/checkout' ? (
        <><CheckoutPage /><Footer /></>
      ) : product ? (
        <><ProductPage product={product} /><Footer /></>
      ) : (
        <HomePage />
      )}
      <button
        className={`scroll-top${scrolled ? ' is-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        ↑ Top
      </button>
    </CartProvider>
  )
}
