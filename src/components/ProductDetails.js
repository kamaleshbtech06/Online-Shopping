import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import products from "../data/products";
import { useCart } from "../context/CartContext";
import { useWishlist } from "../context/WishlistContext";
import "./ProductDetails.css";

function Stars({ rating }) {
  const full = Math.round(rating);
  return <span className="stars">{"★".repeat(full)}{"☆".repeat(5 - full)}</span>;
}

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isSaved, toggle } = useWishlist();
  const product = products.find((p) => String(p.id) === id);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="container pd__missing">
        <h2>We don&apos;t have that piece.</h2>
        <p>It may have sold through. Here&apos;s the current stock instead.</p>
        <Link to="/" className="btn">Back to shop</Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  const handleAdd = () => {
    addToCart(product, qty);
    setAdded(true);
  };

  return (
    <div className="container pd">
      <button className="pd__back" onClick={() => navigate(-1)}>← Back</button>

      <div className="pd__grid">
        <div className="pd__image">
          <img src={product.image} alt={product.name} />
        </div>

        <div>
          <div className="pd__top">
            <div>
              <p className="pd__maker">{product.maker}</p>
              <h1 className="pd__name">{product.name}</h1>
            </div>
            <button
              className={`pd__save ${isSaved(product.id) ? "is-saved" : ""}`}
              onClick={() => toggle(product.id)}
            >
              ♥ {isSaved(product.id) ? "Saved" : "Save"}
            </button>
          </div>

          <div className="pd__rating">
            <Stars rating={product.rating} />
            <span>{product.rating} ({product.reviewCount} reviews)</span>
          </div>

          <div className="shelf" />
          <p className="price pd__price">${product.price}</p>
          {product.stock <= 5 && (
            <p className="pd__stock">Only {product.stock} left in this run</p>
          )}

          <p className="pd__desc">{product.description}</p>

          <dl className="pd__meta">
            <div><dt>Material</dt><dd>{product.material}</dd></div>
            <div><dt>Category</dt><dd>{product.category}</dd></div>
          </dl>

          <div className="pd__actions">
            <div className="pd__qty">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <button className="btn" onClick={handleAdd}>
              {added ? "Added ✓" : "Add to cart"}
            </button>
          </div>
          {added && <Link to="/cart" className="pd__viewcart">View cart →</Link>}
        </div>
      </div>

      <section className="pd__reviews">
        <h2>Reviews</h2>
        <div className="shelf" />
        {product.reviews.map((r, i) => (
          <div className="pd__review" key={i}>
            <div className="pd__review-head">
              <strong>{r.name}</strong>
              <Stars rating={r.rating} />
            </div>
            <p>{r.text}</p>
          </div>
        ))}
      </section>

      {related.length > 0 && (
        <section className="pd__related">
          <h2>You might also like</h2>
          <div className="shelf" />
          <div className="pd__related-grid">
            {related.map((r) => (
              <Link to={`/product/${r.id}`} key={r.id} className="pd__related-card">
                <img src={r.image} alt={r.name} />
                <p className="card__maker">{r.maker}</p>
                <h3 className="card__name">{r.name}</h3>
                <p className="price">${r.price}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default ProductDetails;
