import { useState } from 'react'
import { useCart } from '../store.jsx'
import { goTo } from '../router.js'
import { formatPrice } from '../data.js'
import { Check } from './Icons.jsx'

const STEPS = ['Delivery', 'Payment', 'Review']

export default function CheckoutPage() {
  const { lines, subtotal, clear } = useCart()
  const [step, setStep] = useState(0)
  const [placed, setPlaced] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', postcode: '', country: 'France',
    cardName: '', cardNumber: '', expiry: '', cvv: '',
  })

  const shipping = subtotal >= 500 ? 0 : 25
  const total = subtotal + shipping

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handlePlace = () => {
    clear()
    setOrderNumber('AE-' + Math.floor(100000 + Math.random() * 900000))
    setPlaced(true)
  }

  if (placed) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="checkout-success">
            <div className="checkout-success-icon"><Check size={32} /></div>
            <h1 className="display">Order confirmed</h1>
            <p className="checkout-order-number">Order #{orderNumber}</p>
            <p>Thank you for your order. A confirmation has been sent to <strong>{form.email || 'your email'}</strong>.</p>
            <p className="checkout-success-sub">Your pieces will be hand-wrapped and dispatched within 2–3 working days from our Paris atelier.</p>
            <button className="btn btn-brass" onClick={() => goTo('/')}>Back to home</button>
          </div>
        </div>
      </div>
    )
  }

  if (lines.length === 0) {
    return (
      <div className="checkout-page">
        <div className="container">
          <div className="checkout-empty">
            <h1 className="display">Your bag is empty</h1>
            <p>Add a piece to your bag before heading to checkout.</p>
            <button className="btn btn-brass" onClick={() => goTo('/#pieces')}>
              Discover the collection
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="display checkout-title">Checkout</h1>

        {/* Step indicator */}
        <div className="checkout-steps" aria-label="Checkout progress">
          {STEPS.map((s, i) => (
            <div key={s} className={`checkout-step${i === step ? ' is-active' : ''}${i < step ? ' is-done' : ''}`}>
              <div className="checkout-step-num">
                {i < step ? <Check size={13} /> : i + 1}
              </div>
              <span>{s}</span>
              {i < STEPS.length - 1 && <div className="checkout-step-line" />}
            </div>
          ))}
        </div>

        <div className="checkout-layout">

          {/* Form panels */}
          <div className="checkout-form">

            {/* Step 0 — Delivery */}
            {step === 0 && (
              <form className="checkout-panel" data-reveal onSubmit={(event) => { event.preventDefault(); setStep(1) }}>
                <h2 className="checkout-panel-title">Delivery details</h2>
                <div className="form-row">
                  <div className="form-field">
                    <label>First name</label>
                    <input required autoComplete="given-name" value={form.firstName} onChange={set('firstName')} placeholder="Marie" />
                  </div>
                  <div className="form-field">
                    <label>Last name</label>
                    <input required autoComplete="family-name" value={form.lastName} onChange={set('lastName')} placeholder="Dupont" />
                  </div>
                </div>
                <div className="form-field">
                  <label>Email</label>
                  <input required autoComplete="email" type="email" value={form.email} onChange={set('email')} placeholder="marie@example.com" />
                </div>
                <div className="form-field">
                  <label>Phone</label>
                  <input required autoComplete="tel" type="tel" value={form.phone} onChange={set('phone')} placeholder="+33 6 00 00 00 00" />
                </div>
                <div className="form-field">
                  <label>Address</label>
                  <input required autoComplete="street-address" value={form.address} onChange={set('address')} placeholder="14 Place Vendôme" />
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>City</label>
                    <input required autoComplete="address-level2" value={form.city} onChange={set('city')} placeholder="Paris" />
                  </div>
                  <div className="form-field">
                    <label>Postcode</label>
                    <input required autoComplete="postal-code" value={form.postcode} onChange={set('postcode')} placeholder="75001" />
                  </div>
                </div>
                <div className="form-field">
                  <label>Country</label>
                  <select value={form.country} onChange={set('country')}>
                    {['France','United Kingdom','United States','Germany','Italy','Spain','Japan','Australia'].map(c => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <button className="btn btn-brass checkout-next" type="submit">
                  Continue to payment
                </button>
              </form>
            )}

            {/* Step 1 — Payment */}
            {step === 1 && (
              <form className="checkout-panel" data-reveal onSubmit={(event) => { event.preventDefault(); setStep(2) }}>
                <h2 className="checkout-panel-title">Payment</h2>
                <div className="checkout-secure-badge">
                  <Check size={13} /> Demo checkout — no payment is processed
                </div>
                <div className="form-field">
                  <label>Name on card</label>
                  <input required autoComplete="cc-name" value={form.cardName} onChange={set('cardName')} placeholder="Marie Dupont" />
                </div>
                <div className="form-field">
                  <label>Card number</label>
                  <input required autoComplete="cc-number" inputMode="numeric" value={form.cardNumber} onChange={set('cardNumber')} placeholder="•••• •••• •••• ••••" maxLength={19} />
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label>Expiry</label>
                    <input required autoComplete="cc-exp" value={form.expiry} onChange={set('expiry')} placeholder="MM / YY" maxLength={7} />
                  </div>
                  <div className="form-field">
                    <label>CVV</label>
                    <input required autoComplete="cc-csc" inputMode="numeric" value={form.cvv} onChange={set('cvv')} placeholder="•••" maxLength={4} type="password" />
                  </div>
                </div>
                <div className="checkout-panel-actions">
                  <button className="btn btn-outline-dark" type="button" onClick={() => setStep(0)}>Back</button>
                  <button className="btn btn-brass" type="submit">Review order</button>
                </div>
              </form>
            )}

            {/* Step 2 — Review */}
            {step === 2 && (
              <div className="checkout-panel" data-reveal>
                <h2 className="checkout-panel-title">Review your order</h2>

                <div className="review-section">
                  <div className="review-section-head">
                    <span>Delivery</span>
                    <button className="review-edit" onClick={() => setStep(0)}>Edit</button>
                  </div>
                  <p>{form.firstName} {form.lastName}</p>
                  <p>{form.address}, {form.city} {form.postcode}</p>
                  <p>{form.country}</p>
                  <p>{form.email}</p>
                </div>

                <div className="review-section">
                  <div className="review-section-head">
                    <span>Payment</span>
                    <button className="review-edit" onClick={() => setStep(1)}>Edit</button>
                  </div>
                  <p>Card ending ···· {form.cardNumber.slice(-4) || '••••'}</p>
                </div>

                <div className="review-items">
                  {lines.map((line) => (
                    <div key={line.slug} className="review-item">
                      <img src={line.product.image} alt={line.product.alt} />
                      <div>
                        <p className="review-item-name">{line.product.name}</p>
                        <p className="review-item-qty">Qty: {line.qty}</p>
                      </div>
                      <span className="review-item-price">{formatPrice(line.total)}</span>
                    </div>
                  ))}
                </div>

                <div className="checkout-panel-actions">
                  <button className="btn btn-outline-dark" onClick={() => setStep(1)}>Back</button>
                  <button className="btn btn-brass" onClick={handlePlace}>Place order</button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <aside className="checkout-summary">
            <h2 className="cart-summary-title">Order Summary</h2>
            <div className="checkout-summary-items">
              {lines.map((line) => (
                <div key={line.slug} className="checkout-summary-item">
                  <div className="checkout-summary-img">
                    <img src={line.product.image} alt="" />
                    <span className="checkout-summary-qty">{line.qty}</span>
                  </div>
                  <div>
                    <p className="checkout-summary-name">{line.product.name}</p>
                    <p className="checkout-summary-price">{formatPrice(line.total)}</p>
                  </div>
                </div>
              ))}
            </div>
            <dl className="cart-summary-rows">
              <div><dt>Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
              <div><dt>Shipping</dt><dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd></div>
            </dl>
            <div className="cart-total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
