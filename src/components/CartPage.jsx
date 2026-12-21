import { useCart } from '../store.jsx'
import { goTo } from '../router.js'
import { ArrowRight } from './Icons.jsx'
import { formatPrice } from '../data.js'

export default function CartPage() {
  const { lines, count, subtotal, setQty, remove } = useCart()

  if (count === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="cart-empty">
            <p className="display">Your bag is empty</p>
            <p>Discover our handcrafted pieces made in Paris.</p>
            <button className="btn btn-brass" onClick={() => goTo('/#pieces')}>
              Shop pieces <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    )
  }

  const shipping = subtotal >= 500 ? 0 : 25
  const shippingGap = subtotal >= 500 ? 0 : 500 - subtotal
  const total = subtotal + shipping

  return (
    <div className="cart-page">
      <div className="container">
        <h1 className="display cart-title">Your Bag</h1>
        <p className="cart-count">{count} {count === 1 ? 'item' : 'items'}</p>

        <div className="cart-layout">

          {/* Line items */}
          <div className="cart-items">
            {lines.map((line) => (
              <div key={line.slug} className="cart-item">
                <div className="cart-item-img">
                  <img src={line.product.image} alt={line.product.alt} />
                </div>
                <div className="cart-item-body">
                  <div className="cart-item-top">
                    <div>
                      <button
                        className="cart-item-name"
                        onClick={() => goTo(`/product/${line.slug}`)}
                      >
                        {line.product.name}
                      </button>
                      <p className="cart-item-cat">{line.product.category}</p>
                    </div>
                    <span className="cart-item-price">{formatPrice(line.total)}</span>
                  </div>
                  <div className="cart-item-foot">
                    <div className="qty-control">
                      <button
                        className="qty-btn"
                        onClick={() => setQty(line.slug, line.qty - 1)}
                        disabled={line.qty <= 1}
                        aria-label="Decrease quantity"
                      >−</button>
                      <span className="qty-val">{line.qty}</span>
                      <button
                        className="qty-btn"
                        onClick={() => setQty(line.slug, line.qty + 1)}
                        disabled={line.qty >= 9}
                        aria-label="Increase quantity"
                      >+</button>
                    </div>
                    <button className="cart-remove" onClick={() => remove(line.slug)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <aside className="cart-summary">
            <h2 className="cart-summary-title">Order Summary</h2>
            <dl className="cart-summary-rows">
              <div>
                <dt>Subtotal</dt>
                <dd>{formatPrice(subtotal)}</dd>
              </div>
              <div>
                <dt>Shipping</dt>
                <dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
              </div>
              {shipping > 0 && (
                <div className="cart-shipping-note">
                  <dt></dt>
                  <dd>Free shipping on orders over $500</dd>
                </div>
              )}
              {shipping > 0 && (
                <div className="cart-shipping-progress">
                  <dt></dt>
                  <dd>Add {formatPrice(shippingGap)} more for free shipping</dd>
                </div>
              )}
            </dl>
            <div className="cart-total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>
            <button className="btn btn-brass cart-checkout-btn" onClick={() => goTo('/checkout')}>
              Proceed to checkout <ArrowRight size={16} />
            </button>
            <button className="cart-continue" onClick={() => goTo('/#pieces')}>
              Continue shopping
            </button>
          </aside>
        </div>
      </div>
    </div>
  )
}
