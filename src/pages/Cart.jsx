import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import './Cart.css';

export default function Cart() {
  const {
    cart, removeFromCart, updateQty,
    subtotal, discount, shipping, total,
    promoCode, applyPromo, removePromo,
    clearCart
  } = useStore();

  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState('');
  const [checkoutStep, setCheckoutStep] = useState('cart'); // 'cart' | 'checkout' | 'confirm'
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', address: '', city: '', zip: '', country: 'France', card: '', expiry: '', cvv: '', payment: 'card' });
  const [processing, setProcessing] = useState(false);

  const handlePromo = () => {
    setPromoError('');
    const ok = applyPromo(promoInput);
    if (!ok) { setPromoError('Invalid promo code. Try AYLIN10, BRIDE20, or WELCOME50.'); }
    else { setPromoInput(''); }
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setProcessing(true);
    await new Promise(r => setTimeout(r, 2000));
    setProcessing(false);
    setCheckoutStep('confirm');
    clearCart();
  };

  const fmt = (n) => `$${n.toLocaleString('en-US', { minimumFractionDigits: 0 })}`;

  if (checkoutStep === 'confirm') {
    return (
      <div className="cart-page">
        <div className="order-confirm">
          <div className="order-confirm__icon">✦</div>
          <h2>Thank You for Your Order</h2>
          <p>Your order has been confirmed and will be lovingly crafted in our Parisian atelier. You'll receive an email confirmation shortly.</p>
          <div className="order-confirm__details">
            <span>Estimated delivery: 10–12 weeks</span>
            <span>A personal fitting will be arranged</span>
          </div>
          <Link to="/" className="btn-dark" style={{ display: 'inline-block', marginTop: '40px' }}>Return Home</Link>
        </div>
      </div>
    );
  }

  if (cart.length === 0 && checkoutStep === 'cart') {
    return (
      <div className="cart-page">
        <div className="cart-empty">
          <div className="cart-empty__icon">◇</div>
          <h2>Your Cart is Empty</h2>
          <p>Discover our collections and find something beautiful.</p>
          <Link to="/collections" className="btn-dark" style={{ display: 'inline-block', marginTop: '32px' }}>Explore Collections</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="cart-header">
        <span className="section-label">Your Selection</span>
        <h1>Shopping <em>Cart</em></h1>
      </div>

      {checkoutStep === 'cart' ? (
        <div className="cart-layout">
          {/* Cart items */}
          <div className="cart-items">
            <div className="cart-items-header">
              <span>Item</span><span>Size</span><span>Qty</span><span>Price</span>
            </div>
            {cart.map(item => (
              <div key={item.key} className="cart-item">
                <div className="cart-item__img-wrap">
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="cart-item__details">
                  <h3>{item.name}</h3>
                  <p className="cart-item__cat">{item.category || 'Bridal'}</p>
                </div>
                <span className="cart-item__size">{item.selectedSize}</span>
                <div className="cart-item__qty">
                  <button onClick={() => updateQty(item.key, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.key, item.qty + 1)}>+</button>
                </div>
                <div className="cart-item__price-wrap">
                  <span className="cart-item__price">{fmt(item.price * item.qty)}</span>
                  <button className="cart-item__remove" onClick={() => removeFromCart(item.key)}>Remove</button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>

            {/* Promo */}
            <div className="promo-section">
              <label>Promo Code</label>
              {promoCode ? (
                <div className="promo-applied">
                  <span>✓ {promoCode.code} — {promoCode.label}</span>
                  <button onClick={removePromo}>✕</button>
                </div>
              ) : (
                <div className="promo-input-wrap">
                  <input
                    type="text"
                    placeholder="Enter code"
                    value={promoInput}
                    onChange={e => setPromoInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handlePromo()}
                  />
                  <button className="promo-btn" onClick={handlePromo}>Apply</button>
                </div>
              )}
              {promoError && <p className="promo-error">{promoError}</p>}
              <p className="promo-hint">Try: AYLIN10 · BRIDE20 · WELCOME50</p>
            </div>

            <div className="summary-lines">
              <div className="summary-line"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
              {discount > 0 && (
                <div className="summary-line summary-line--discount">
                  <span>Discount</span><span>−{fmt(discount)}</span>
                </div>
              )}
              <div className="summary-line">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Complimentary' : fmt(shipping)}</span>
              </div>
              {shipping > 0 && <p className="free-ship-note">Free shipping on orders over $5,000</p>}
              <div className="summary-line summary-line--total">
                <span>Total</span><span>{fmt(total)}</span>
              </div>
            </div>

            <button className="checkout-btn" onClick={() => setCheckoutStep('checkout')}>
              Proceed to Checkout
            </button>

            <div className="payment-icons">
              {['Visa', 'MC', 'Amex', 'PayPal'].map(p => (
                <span key={p} className="payment-icon">{p}</span>
              ))}
            </div>

            <p className="secure-note">🔒 Secure checkout · SSL encrypted</p>
          </div>
        </div>
      ) : (
        /* Checkout form */
        <div className="checkout-layout">
          <form className="checkout-form" onSubmit={handleCheckout}>
            <div className="checkout-section">
              <h3>Contact Information</h3>
              <div className="form-row">
                <div className="form-field">
                  <label>First Name</label>
                  <input required value={form.firstName} onChange={e => setForm(p => ({ ...p, firstName: e.target.value }))} />
                </div>
                <div className="form-field">
                  <label>Last Name</label>
                  <input required value={form.lastName} onChange={e => setForm(p => ({ ...p, lastName: e.target.value }))} />
                </div>
              </div>
              <div className="form-field">
                <label>Email</label>
                <input type="email" required value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} />
              </div>
            </div>

            <div className="checkout-section">
              <h3>Shipping Address</h3>
              <div className="form-field">
                <label>Address</label>
                <input required value={form.address} onChange={e => setForm(p => ({ ...p, address: e.target.value }))} />
              </div>
              <div className="form-row">
                <div className="form-field">
                  <label>City</label>
                  <input required value={form.city} onChange={e => setForm(p => ({ ...p, city: e.target.value }))} />
                </div>
                <div className="form-field">
                  <label>Postal Code</label>
                  <input required value={form.zip} onChange={e => setForm(p => ({ ...p, zip: e.target.value }))} />
                </div>
              </div>
              <div className="form-field">
                <label>Country</label>
                <select value={form.country} onChange={e => setForm(p => ({ ...p, country: e.target.value }))}>
                  {['France', 'United Kingdom', 'United States', 'Germany', 'Italy', 'Spain', 'India', 'UAE', 'Singapore'].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="checkout-section">
              <h3>Payment Method</h3>
              <div className="payment-methods">
                {[
                  { key: 'card', label: 'Credit / Debit Card' },
                  { key: 'paypal', label: 'PayPal' },
                  { key: 'bank', label: 'Bank Transfer' },
                ].map(m => (
                  <label key={m.key} className={`payment-method ${form.payment === m.key ? 'selected' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      value={m.key}
                      checked={form.payment === m.key}
                      onChange={() => setForm(p => ({ ...p, payment: m.key }))}
                    />
                    {m.label}
                  </label>
                ))}
              </div>

              {form.payment === 'card' && (
                <div className="card-fields">
                  <div className="form-field">
                    <label>Card Number</label>
                    <input placeholder="•••• •••• •••• ••••" maxLength={19}
                      value={form.card}
                      onChange={e => {
                        const v = e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
                        setForm(p => ({ ...p, card: v }));
                      }}
                    />
                  </div>
                  <div className="form-row">
                    <div className="form-field">
                      <label>Expiry</label>
                      <input placeholder="MM/YY" maxLength={5}
                        value={form.expiry}
                        onChange={e => {
                          let v = e.target.value.replace(/\D/g, '');
                          if (v.length >= 3) v = v.slice(0, 2) + '/' + v.slice(2, 4);
                          setForm(p => ({ ...p, expiry: v }));
                        }}
                      />
                    </div>
                    <div className="form-field">
                      <label>CVV</label>
                      <input placeholder="•••" maxLength={3} value={form.cvv}
                        onChange={e => setForm(p => ({ ...p, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) }))}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button type="submit" className="checkout-submit" disabled={processing}>
              {processing ? (
                <span className="processing-text">
                  <span className="auth-spinner" style={{ borderColor: 'rgba(255,255,255,0.3)', borderTopColor: 'white' }} />
                  Processing...
                </span>
              ) : `Place Order — ${fmt(total)}`}
            </button>

            <button type="button" className="back-to-cart" onClick={() => setCheckoutStep('cart')}>
              ← Back to Cart
            </button>
          </form>

          {/* Order summary sidebar */}
          <div className="checkout-summary">
            <h3>Your Order</h3>
            {cart.map(item => (
              <div key={item.key} className="checkout-item">
                <div className="checkout-item__img"><img src={item.img} alt={item.name} /></div>
                <div className="checkout-item__info">
                  <p className="checkout-item__name">{item.name}</p>
                  <p className="checkout-item__meta">Size: {item.selectedSize} · Qty: {item.qty}</p>
                </div>
                <span className="checkout-item__price">{fmt(item.price * item.qty)}</span>
              </div>
            ))}
            <div className="checkout-summary-lines">
              <div className="summary-line"><span>Subtotal</span><span>{fmt(subtotal)}</span></div>
              {discount > 0 && <div className="summary-line summary-line--discount"><span>Discount</span><span>−{fmt(discount)}</span></div>}
              <div className="summary-line"><span>Shipping</span><span>{shipping === 0 ? 'Free' : fmt(shipping)}</span></div>
              <div className="summary-line summary-line--total"><span>Total</span><span>{fmt(total)}</span></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
