import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const {
    items, updateQty, removeFromCart, subtotal,
    coupon, couponError, applyCoupon, discount, shipping, total,
  } = useCart();
  const [code, setCode] = useState("");
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div className="container cart cart--empty">
        <h1>Your cart is empty.</h1>
        <p>Nothing on the shelf yet.</p>
        <Link to="/" className="btn">Browse the shop</Link>
      </div>
    );
  }

  return (
    <div className="container cart">
      <h1>Your cart</h1>
      <div className="shelf cart__rule" />

      <div className="cart__list">
        {items.map(({ product, qty }) => (
          <div className="cart__row" key={product.id}>
            <Link to={`/product/${product.id}`} className="cart__thumb">
              <img src={product.image} alt={product.name} />
            </Link>
            <div className="cart__info">
              <p className="cart__maker">{product.maker}</p>
              <Link to={`/product/${product.id}`} className="cart__name">{product.name}</Link>
              <p className="price">${product.price}</p>
            </div>
            <div className="cart__qty">
              <button onClick={() => updateQty(product.id, qty - 1)}>−</button>
              <span>{qty}</span>
              <button onClick={() => updateQty(product.id, qty + 1)}>+</button>
            </div>
            <p className="price cart__linetotal">${(product.price * qty).toFixed(0)}</p>
            <button className="cart__remove" onClick={() => removeFromCart(product.id)} aria-label={`Remove ${product.name}`}>✕</button>
          </div>
        ))}
      </div>

      <div className="cart__summary">
        <div className="shelf" />

        <div className="cart__coupon">
          <input
            type="text"
            placeholder="Coupon code (try WELCOME10)"
            value={code}
            onChange={(e) => setCode(e.target.value)}
          />
          <button className="btn--ghost btn" onClick={() => applyCoupon(code)}>Apply</button>
        </div>
        {couponError && <p className="cart__coupon-error">{couponError}</p>}
        {coupon && <p className="cart__coupon-ok">Applied {coupon.code} — {coupon.discount * 100}% off</p>}

        <div className="cart__summary-row"><span>Subtotal</span><span className="price">${subtotal.toFixed(0)}</span></div>
        {discount > 0 && (
          <div className="cart__summary-row cart__summary-row--discount">
            <span>Discount</span><span className="price">−${discount.toFixed(0)}</span>
          </div>
        )}
        <div className="cart__summary-row">
          <span>Shipping</span>
          <span className="price">{shipping === 0 ? "Free" : `$${shipping}`}</span>
        </div>
        <div className="cart__summary-row cart__summary-row--total">
          <span>Total</span><span className="price">${total.toFixed(0)}</span>
        </div>
        <p className="cart__note">Free shipping over $100.</p>
        <button className="btn cart__checkout" onClick={() => navigate("/checkout")}>Checkout</button>
      </div>
    </div>
  );
}

export default Cart;
