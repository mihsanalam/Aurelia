import { Diamond, Instagram, Pinterest, Youtube } from './Icons.jsx'

const columns = [
  {
    title: 'Shop',
    links: [
      ['Engagement rings', '#pieces'],
      ['Wedding bands', '#collections'],
      ['Necklaces', '#collections'],
      ['Earrings', '#collections'],
      ['Gifts', '#pieces'],
    ],
  },
  {
    title: 'Visit',
    links: [
      ['Book an appointment', '#appointments'],
      ['Shipping and returns', '#appointments'],
      ['Repairs and resizing', '#atelier'],
      ['Size guide', '#pieces'],
      ['Contact', 'mailto:atelier@aurelia.example'],
    ],
  },
]

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a className="logo" href="#top" aria-label="Aurélia home">
              <Diamond size={15} className="logo-mark" />
              <span>AURÉLIA</span>
            </a>
            <p className="footer-blurb">
              Fine jewellery made in Paris from recycled 18k gold. Engagement rings, wedding bands
              and gifts, hand-set in one atelier.
            </p>
            <div className="footer-socials">
              <a href="#top" aria-label="Instagram">
                <Instagram />
              </a>
              <a href="#top" aria-label="Pinterest">
                <Pinterest />
              </a>
              <a href="#top" aria-label="YouTube">
                <Youtube />
              </a>
            </div>
          </div>

          {columns.map((column) => (
            <div className="footer-col" key={column.title}>
              <h3>{column.title}</h3>
              <ul>
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-col footer-visit">
            <h3>Atelier</h3>
            <p>
              18 rue de la Paix
              <br />
              75002 Paris
            </p>
            <p>
              Tuesday to Saturday
              <br />
              10:00 to 18:30, by appointment
            </p>
            <a className="footer-contact" href="mailto:atelier@aurelia.example">
              atelier@aurelia.example
            </a>
            <a className="footer-contact" href="tel:+33184000000">
              +33 1 84 00 00 00
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} Aurélia. All rights reserved.</p>
          <p className="footer-legal">
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
            <a href="#top">Cookies</a>
          </p>
          <p>Fine jewellery, Paris</p>
        </div>
      </div>
    </footer>
  )
}
