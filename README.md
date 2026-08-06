# Verve Market — Advanced React Storefront

A fuller e-commerce build on top of the original scaffold, with search,
filtering, wishlist, reviews, coupons, and a multi-step checkout.

## Run it
```
npm install
npm start
```

## What's new vs. the first version
- **Search** — header search bar, filters products by name/maker/category (`/?q=...`)
- **Filter + sort** — category pills, max-price slider, sort by price/rating
- **Pagination** — 6 products per page
- **Wishlist** — heart icon on cards + product page, dedicated `/wishlist` route
- **Reviews & ratings** — star ratings and per-product reviews on the product page
- **Related products** — shown at the bottom of each product page
- **Coupons** — try `WELCOME10` or `MAKER15` in the cart
- **Free shipping threshold** — free over $100, otherwise a flat $8
- **Multi-step checkout** — shipping → payment → review → confirmation
  (`/checkout`, `/order-confirmation`) — no real payment is processed

## Structure
- `src/data/products.js` — 8 products with ratings, reviews, stock
- `src/context/CartContext.js` — cart, coupons, totals
- `src/context/WishlistContext.js` — saved product ids
- `src/components/` — Header, Footer, Home, ProductDetails, Cart, Wishlist,
  Checkout, OrderConfirmation, About, Login
