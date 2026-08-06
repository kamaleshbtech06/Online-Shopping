import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

const STEPS = ["Shipping", "Payment", "Review"];

function Checkout() {
  const { items, subtotal, discount, shipping, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [shippingInfo, setShippingInfo] = useState({ name: "", address: "", city: "", zip: "" });
  const [paymentInfo, setPaymentInfo] = useState({ card: "", expiry: "", cvc: "" });
  const [error, setError] = useState("");

  if (items.length === 0) {
    return (
      <div className="container checkout checkout--empty">
        <h1>Nothing to check out.</h1>
        <Link to="/" className="btn">Back to shop</Link>
      </div>
    );
  }

  const next = () => {
    if (step === 0) {
      if (!shippingInfo.name || !shippingInfo.address || !shippingInfo.city || !shippingInfo.zip) {
        setError("Fill in your shipping details to continue.");
        return;
      }
    }
    if (step === 1) {
      if (!paymentInfo.card || !paymentInfo.expiry || !paymentInfo.cvc) {
        setError("Enter your card details to continue.");
        return;
      }
    }
    setError("");
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const placeOrder = () => {
    const orderId = "VM-" + Math.floor(100000 + Math.random() * 900000);
    clearCart();
    navigate("/order-confirmation", { state: { orderId, total } });
  };

  return (
    <div className="container checkout">
      <h1>Checkout</h1>
      <div className="checkout__steps">
        {STEPS.map((s, i) => (
          <div key={s} className={`checkout__step ${i === step ? "is-active" : ""} ${i < step ? "is-done" : ""}`}>
            <span>{i + 1}</span> {s}
          </div>
        ))}
      </div>

      <div className="checkout__grid">
        <div className="checkout__form">
          {error && <p className="checkout__error">{error}</p>}

          {step === 0 && (
            <div className="checkout__fields">
              <label>Full name
                <input value={shippingInfo.name} onChange={(e) => setShippingInfo({ ...shippingInfo, name: e.target.value })} />
              </label>
              <label>Address
                <input value={shippingInfo.address} onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })} />
              </label>
              <div className="checkout__row2">
                <label>City
                  <input value={shippingInfo.city} onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })} />
                </label>
                <label>ZIP / Postal code
                  <input value={shippingInfo.zip} onChange={(e) => setShippingInfo({ ...shippingInfo, zip: e.target.value })} />
                </label>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="checkout__fields">
              <label>Card number
                <input placeholder="4242 4242 4242 4242" value={paymentInfo.card} onChange={(e) => setPaymentInfo({ ...paymentInfo, card: e.target.value })} />
              </label>
              <div className="checkout__row2">
                <label>Expiry
                  <input placeholder="MM/YY" value={paymentInfo.expiry} onChange={(e) => setPaymentInfo({ ...paymentInfo, expiry: e.target.value })} />
                </label>
                <label>CVC
                  <input placeholder="123" value={paymentInfo.cvc} onChange={(e) => setPaymentInfo({ ...paymentInfo, cvc: e.target.value })} />
                </label>
              </div>
              <p className="checkout__hint">This is a front-end demo — no real payment is processed.</p>
            </div>
          )}

          {step === 2 && (
            <div className="checkout__review">
              <h3>Shipping to</h3>
              <p>{shippingInfo.name}<br />{shippingInfo.address}<br />{shippingInfo.city}, {shippingInfo.zip}</p>
              <h3>Items</h3>
              {items.map(({ product, qty }) => (
                <div className="checkout__review-row" key={product.id}>
                  <span>{product.name} × {qty}</span>
                  <span className="price">${(product.price * qty).toFixed(0)}</span>
                </div>
              ))}
            </div>
          )}

          <div className="checkout__actions">
            {step > 0 && <button className="btn--ghost btn" onClick={() => setStep((s) => s - 1)}>Back</button>}
            {step < STEPS.length - 1 ? (
              <button className="btn" onClick={next}>Continue</button>
            ) : (
              <button className="btn" onClick={placeOrder}>Place order</button>
            )}
          </div>
        </div>

        <aside className="checkout__summary">
          <h3>Order summary</h3>
          <div className="shelf" />
          <div className="checkout__summary-row"><span>Subtotal</span><span className="price">${subtotal.toFixed(0)}</span></div>
          {discount > 0 && <div className="checkout__summary-row"><span>Discount</span><span className="price">−${discount.toFixed(0)}</span></div>}
          <div className="checkout__summary-row"><span>Shipping</span><span className="price">{shipping === 0 ? "Free" : `$${shipping}`}</span></div>
          <div className="checkout__summary-row checkout__summary-row--total"><span>Total</span><span className="price">${total.toFixed(0)}</span></div>
        </aside>
      </div>
    </div>
  );
}

export default Checkout;
