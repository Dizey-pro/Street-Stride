# Stride District — Demo E-commerce Website

A responsive front-end storefront inspired by the supplied streetwear reference image.

## Files
- `index.html` — page structure and content
- `styles.css` — responsive styling, layout, colours and animations
- `app.js` — product rendering, category filtering, search, wishlist and cart interactions

## Run locally
1. Download and extract the ZIP.
2. Open `index.html` in a modern browser.
3. For a local development server, open this folder in VS Code and use the Live Server extension, or run:
   `python -m http.server 8000`
4. Visit `http://localhost:8000`.

## Included demo functionality
- Responsive desktop and mobile navigation
- Product cards rendered from a JavaScript product array
- Category filters and product search
- Add-to-cart, quantity changes and item removal
- Cart and wishlist saved in browser `localStorage`
- Newsletter form interaction (demo only)
- Toast notifications

## Important before launch
This is a front-end prototype, not a production-ready online store.
- Product photos are remote Unsplash images; replace them with your own licensed product photography.
- Replace demo brand copy, product names, prices, contact details and policies.
- Connect a real database / inventory service.
- Implement customer authentication and server-side order handling.
- Connect a supported payment provider and verify payments server-side.
- Configure shipping, tax, email delivery, analytics, security and legal pages.
- Never collect or store raw card details in this front-end project.

The checkout button intentionally does not process payments.
