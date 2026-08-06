import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <div className="site-footer__mark">Verve<span>Market</span></div>
          <p className="site-footer__note">
            Small-batch goods from independent makers, with search, saved
            items, and coupon-ready checkout.
          </p>
        </div>
        <div>
          <h3 className="site-footer__heading">Shop</h3>
          <div className="shelf" />
          <ul className="site-footer__list">
            <li><Link to="/">All products</Link></li>
            <li><Link to="/wishlist">Saved items</Link></li>
            <li><Link to="/cart">Cart</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="site-footer__heading">Studio</h3>
          <div className="shelf" />
          <ul className="site-footer__list">
            <li><Link to="/about">About</Link></li>
            <li>hello@vervemarket.co</li>
          </ul>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <span>© {new Date().getFullYear()} Verve Market</span>
        <span>Made for makers</span>
      </div>
    </footer>
  );
}

export default Footer;
