import { useEffect, useState } from 'react'
import { Search, Bag, Heart, Menu } from './Icons.jsx'
import { useCart } from '../store.jsx'
import { goTo, useRoute } from '../router.js'

const links = [
  { label: 'Collections', href: '#collections' },
  { label: 'Pieces', href: '#pieces' },
  { label: 'Atelier', href: '#atelier' },
  { label: 'Appointments', href: '#appointments' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { count } = useCart()
  const path = useRoute()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav${scrolled || path !== '/' ? ' is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a className="logo" href="/" onClick={(e) => { e.preventDefault(); goTo('/') }} aria-label="Aurélia home">
          <span>AURÉLIA</span>
        </a>

        <nav aria-label="Primary">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} onClick={(e) => { e.preventDefault(); goTo(link.href) }}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button className="nav-icon" aria-label="Search">
            <Search />
          </button>
          <button className="nav-icon nav-heart" aria-label="Saved pieces">
            <Heart />
          </button>
          <button
            className="nav-icon nav-bag"
            aria-label={`Shopping bag, ${count} items`}
            onClick={() => goTo('/cart')}
          >
            <Bag />
            {count > 0 && <span className="bag-count">{count}</span>}
          </button>
          <button className="nav-icon nav-menu" aria-label="Open menu">
            <Menu />
          </button>
        </div>
      </div>
    </header>
  )
}
