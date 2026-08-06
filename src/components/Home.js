import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import products from "../data/products";
import { useWishlist } from "../context/WishlistContext";
import "./Home.css";

const PAGE_SIZE = 6;

function Stars({ rating }) {
  const full = Math.round(rating);
  return (
    <span className="stars">
      {"★".repeat(full)}{"☆".repeat(5 - full)}
    </span>
  );
}

function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = searchParams.get("q") || "";
  const categories = ["All", ...new Set(products.map((p) => p.category))];
  const [active, setActive] = useState("All");
  const [sort, setSort] = useState("featured");
  const [maxPrice, setMaxPrice] = useState(200);
  const [page, setPage] = useState(1);
  const { isSaved, toggle } = useWishlist();

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.price <= maxPrice);
    if (active !== "All") list = list.filter((p) => p.category === active);
    if (q) {
      const term = q.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.maker.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term)
      );
    }
    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [active, sort, maxPrice, q]);

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const clearSearch = () => {
    searchParams.delete("q");
    setSearchParams(searchParams);
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="hero__eyebrow">Small-batch, restocked rarely</p>
            <h1 className="hero__title">
              Objects made by hand,<br />built to be used daily.
            </h1>
            <p className="hero__body">
              Search, filter by category or price, sort by rating, and save
              pieces for later &mdash; everything still comes from makers
              working alone or in shops of three.
            </p>
            <a href="#shop" className="btn">Browse the shelf</a>
          </div>
          <div className="hero__image">
            <img
              src="https://images.unsplash.com/photo-1449247709967-d4461a6a6103?w=900&q=80"
              alt="Handmade ceramics and wood goods arranged on a shelf"
            />
          </div>
        </div>
      </section>

      <section id="shop" className="container shop">
        <div className="shop__heading">
          <h2>{q ? `Results for "${q}"` : "Current stock"}</h2>
          <div className="shelf" />
        </div>

        {q && (
          <button className="shop__clear" onClick={clearSearch}>
            Clear search ✕
          </button>
        )}

        <div className="shop__controls">
          <div className="shop__filters">
            {categories.map((c) => (
              <button
                key={c}
                className={`shop__filter ${active === c ? "is-active" : ""}`}
                onClick={() => { setActive(c); setPage(1); }}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="shop__sort">
            <label>
              Max price ${maxPrice}
              <input
                type="range"
                min="40"
                max="200"
                value={maxPrice}
                onChange={(e) => { setMaxPrice(Number(e.target.value)); setPage(1); }}
              />
            </label>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="featured">Featured</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
        </div>

        {visible.length === 0 ? (
          <p className="shop__empty">No pieces match those filters right now.</p>
        ) : (
          <div className="shop__grid">
            {visible.map((p) => (
              <div className="card" key={p.id}>
                <button
                  className={`card__save ${isSaved(p.id) ? "is-saved" : ""}`}
                  onClick={() => toggle(p.id)}
                  aria-label="Save to wishlist"
                >
                  ♥
                </button>
                <Link to={`/product/${p.id}`}>
                  <div className="card__image">
                    <img src={p.image} alt={p.name} />
                    {p.stock <= 5 && (
                      <span className="card__badge">Only {p.stock} left</span>
                    )}
                  </div>
                  <p className="card__maker">{p.maker}</p>
                  <h3 className="card__name">{p.name}</h3>
                  <Stars rating={p.rating} />
                  <div className="shelf" />
                  <p className="price">${p.price}</p>
                </Link>
              </div>
            ))}
          </div>
        )}

        {pageCount > 1 && (
          <div className="shop__pagination">
            {Array.from({ length: pageCount }, (_, i) => i + 1).map((n) => (
              <button
                key={n}
                className={n === page ? "is-active" : ""}
                onClick={() => setPage(n)}
              >
                {n}
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
