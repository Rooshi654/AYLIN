# AYLIN — Haute Couture E-Commerce

A luxury fashion e-commerce web application built with React and Vite. AYLIN offers a curated shopping experience across haute couture collections, bridal wear, and accessories — complete with a fully functional cart, wishlist, checkout flow, and editorial lookbook.

---

## ✦ Live Preview

> Coming soon — deploy link will be added here.

---

## ✦ Screenshots

| Home | Collections | Cart |
|------|-------------|------|
| ![Home](./screenshots/home.png) | ![Collections](./screenshots/collections.png) | ![Bridal](./screenshots/bridal.png) |

---

## ✦ Features

- **Hero Slider** — Auto-cycling full-screen hero with Ken Burns pan/zoom effect and manual slide indicators
- **Collections** — Filterable product grid across 4 collections: Spring Series, Midnight Blues, In the Hues, Classique
- **Bridal** — Dedicated bridal boutique with atelier appointment experience
- **Accessories** — Curated accessories section
- **Lookbook** — Masonry editorial gallery with full-screen lightbox (keyboard navigable)
- **Atelier** — Brand story, values, and studio information page
- **Cart** — Add/remove items, quantity controls, real-time order summary
- **Promo Codes** — Working discount codes (`AYLIN10`, `BRIDE20`, `WELCOME50`)
- **Free Shipping** — Automatically applied on orders over $5,000
- **Checkout** — Multi-step flow: contact → shipping address → payment → order confirmation
- **Wishlist** — Heart-toggle on every product, saved to dedicated wishlist page
- **Auth Modal** — Sign In / Sign Up with form validation
- **Toast Notifications** — Animated feedback for cart, wishlist, and promo actions
- **Responsive** — Fully mobile-responsive at 600px, 768px, and 1024px breakpoints
- **Scroll Animations** — Intersection Observer-powered reveal animations throughout

---

## ✦ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.x | UI component library |
| React Router DOM | 7.x | Client-side routing |
| React Context API | Built-in | Global state (cart, wishlist, auth) |
| Vite | 8.x | Build tool and dev server |
| CSS3 (Custom) | — | All styling, no UI libraries used |
| Google Fonts | — | Cormorant Garamond, Cinzel, Jost |

---

## ✦ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/aylin.git

# 2. Navigate into the project
cd aylin

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

The output will be in the `dist/` folder, ready to deploy.

---

## ✦ Project Structure

```
src/
├── context/
│   └── StoreContext.jsx     # Global state: cart, wishlist, auth, promos
├── data/
│   └── products.js          # All product data and promo code definitions
├── components/
│   ├── Navbar.jsx            # Responsive navigation with mobile menu
│   ├── ProductCard.jsx       # Reusable card with hover overlay + size picker
│   ├── AuthModal.jsx         # Sign in / Sign up modal
│   ├── Footer.jsx            # Site footer with newsletter
│   └── ToastContainer.jsx    # Animated notifications
├── pages/
│   ├── Home.jsx              # Landing page
│   ├── Collections.jsx       # Filterable collections grid
│   ├── Bridal.jsx            # Bridal boutique
│   ├── Accessories.jsx       # Accessories
│   ├── Lookbook.jsx          # Editorial masonry gallery
│   ├── Atelier.jsx           # Brand story page
│   ├── Cart.jsx              # Cart + full checkout flow
│   └── Wishlist.jsx          # Saved items
├── App.jsx                   # Root component + router
├── main.jsx                  # React entry point
└── index.css                 # Global styles and CSS variables
```

---

## ✦ Promo Codes

| Code | Discount |
|------|----------|
| `AYLIN10` | 10% off your order |
| `BRIDE20` | 20% off for brides |
| `WELCOME50` | $50 flat discount |

---

## ✦ Design System

The entire visual identity is driven by CSS custom properties defined in `index.css`:

```css
--ivory:      #faf8f5   /* Page background      */
--warm-white: #f5f1eb   /* Section backgrounds  */
--taupe:      #c4a882   /* Accents              */
--gold:       #c9a96e   /* Highlights, borders  */
--charcoal:   #1c1c1c   /* Primary text, CTAs   */
```

**Typefaces:** Cormorant Garamond (display) · Cinzel (labels/logo) · Jost (body)

---

## ✦ Author

**Rooshikaa J**
Registration No: 24BCE2657
VIT University — B.Tech Computer Science & Engineering

---

## ✦ License

This project was built for educational purposes. All product imagery is sourced from Pinterest and remains the property of their respective owners.
