# NovaMart

A portfolio-quality eCommerce frontend built with **React**, **Vite**, and **React Router**.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![License](https://img.shields.io/badge/License-MIT-green)

> **Shop smarter. Live better.**

---

## Overview

NovaMart is a fully client-side eCommerce experience designed as a professional portfolio project. It features multi-page routing, product catalogue, search & filters, shopping cart, wishlist, checkout simulation, dark mode, and a polished UI suitable for a real small-business launch.

**Currency:** Nigerian Naira (₦)

---

## Features

- Multi-page routing (Home, Shop, Categories, Product Details, Cart, Wishlist, Checkout, About, Contact, FAQ, Shipping, Privacy, Terms, 404)
- Product catalogue with Unsplash images, ratings, badges, and specifications
- Instant search, category filters, and sorting
- Shopping cart with quantity controls, coupon field (`NOVA10`), and localStorage persistence
- Wishlist with heart icon and navbar badge
- Frontend checkout with form validation, loading state, and success screen
- Dark / Light mode (persisted)
- Framer Motion page animations
- Toast notifications (react-toastify)
- Fully responsive (desktop → mobile)
- Accessible (semantic HTML, ARIA labels, focus states)
- SEO meta tags and branded favicon

---

## Tech Stack

| Technology        | Purpose                    |
|-------------------|----------------------------|
| React 19          | UI library                 |
| Vite 8            | Build tool                 |
| React Router 7    | Client-side routing        |
| Framer Motion     | Animations                 |
| react-toastify    | Toast notifications        |
| CSS custom props  | Theming & dark mode        |
| localStorage      | Cart, wishlist, theme      |

---

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Production build
npm run build
npm run preview
```

Open [http://localhost:5173](http://localhost:5173).

---

## Folder Structure

```
src/
├── components/       # Shared UI (NavBar, Footer, ProductCard, Layout, Icons)
├── context/          # StoreContext (cart, wishlist, theme)
├── data/             # products.js
├── pages/            # Route pages
├── App.jsx           # Router setup
├── main.jsx
└── index.css         # Global styles + dark mode
```

---

## Coupon Code

On the cart page, try coupon **`NOVA10`** for 10% off (frontend demo).

---

## Deployment

### Vercel
1. Push to GitHub
2. Import in Vercel → Framework: Vite → Deploy

### Netlify
```bash
npm run build
# Deploy the dist/ folder
```

---

## Future Improvements

- [ ] React Router data loaders
- [ ] Product reviews form
- [ ] Image zoom on product page
- [ ] Order history (localStorage)
- [ ] Unit tests with Vitest
- [ ] Real payment gateway (Paystack / Flutterwave)

---

## Licence

MIT © NovaMart
