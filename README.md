# Playwrights Café & Catering: design concept

React, Vite, Tailwind CSS v4 and Motion.

    npm install
    npm run dev
    npm run build

- `src/data/menu.js`: every dish, price and dietary code, from the café's PDF menu (May 2026)
- `src/data/cafe.js`: contact details, opening hours and booking slots
- `src/index.css`: colours, type and the scooped "plaque" corners
- `public/`: logo (traced from the PDF menu), the café's own photos, the menu PDF

The booking form writes an email to the café. It is not a live booking system.
The page is set to `noindex`; remove that tag in `index.html` before a real launch.
