<div align="center">
  <h1>AURÉLIA</h1>
  <p><strong>Fine jewellery, imagined in Paris.</strong></p>
  <p>A refined, responsive storefront concept for a fictional jewellery atelier—built around considered craft, quiet typography, and a smooth shopping journey.</p>
  <p>
    <img src="https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white" alt="React 18" />
    <img src="https://img.shields.io/badge/Vite-6-646cff?logo=vite&logoColor=white" alt="Vite 6" />
    <img src="https://img.shields.io/badge/GSAP-motion-88ce02?logo=greensock&logoColor=white" alt="GSAP" />
    <img src="https://img.shields.io/badge/status-demo-b98f52" alt="Demo project" />
  </p>
</div>

## Screenshots

### Home — an editorial introduction to the collection

![Aurélia homepage](screenshots/homepage.png)

### Product — gallery, details, and add-to-bag actions

![Aurélia product detail page](screenshots/product-page.png)

### Shopping bag — quantities, subtotal, and checkout entry

![Aurélia shopping bag](screenshots/cart-page.png)

### Checkout — delivery, payment demo, and order review

![Aurélia checkout](screenshots/checkout-page.png)

## About

Aurélia is a front-end design and interaction demo for a fictional Paris fine-jewellery maison. Its forest-green, brass, and porcelain palette frames an editorial collection experience, while product details, a persistent local bag, and a multi-step checkout provide an end-to-end storefront prototype.

The brand, catalogue, prices, atelier information, and checkout confirmation are fictional. The checkout is for demonstration only; it does not connect to a payment provider, place a real order, or transmit card details. Jewellery photography is bundled locally from Pexels; review the [Pexels license](https://www.pexels.com/license/) before reusing the images.

## Highlights

- Responsive home page with collection discovery, featured pieces, atelier storytelling, appointments, and newsletter sections.
- Product detail pages with image thumbnails, product information, and add-to-bag / buy-now actions.
- Shopping bag with quantity controls, item removal, calculated totals, and free-shipping threshold.
- Multi-step delivery, demo payment, and order-review checkout flow.
- Bag contents stored in browser local storage.
- Quantity selector and free-shipping progress on product and cart pages.
- Keyboard navigation for the collection carousel.
- Order confirmation with an order number on checkout.
- Motion and scroll reveals powered by GSAP, with reduced-motion preferences respected.

## How to order

1. Browse the collection and choose a piece.
2. Select the quantity and add it to your bag.
3. Review your bag and proceed to checkout.
4. Enter delivery and payment details — this is a demo, so no real payment is processed.
5. Confirm your order and keep the order number for your records.

All prices are fictional and the checkout does not place a real order.

## Run locally

**Requirements:** Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

Create a production build with:

```bash
npm run build
```

Preview the production build with:

```bash
npm run preview
```

## Tech stack

- React 18
- Vite 6
- GSAP and ScrollTrigger
- CSS, with responsive layouts and reduced-motion support

## Project structure

```text
src/
  components/    Page sections and shopping flow screens
  App.jsx        Main route selection and page composition
  data.js        Fictional catalogue and editorial content
  router.js      Lightweight client-side navigation
  store.jsx      Persistent shopping-bag state
  styles.css     Global styles and responsive layouts
screenshots/     README screenshots
public/          Static assets, including fonts
```

## Notes

This is a UI hackathon project, not a production commerce system. It has no backend, inventory, customer accounts, appointment booking service, or real payment processing. Do not enter real payment details.
