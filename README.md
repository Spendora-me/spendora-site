# Spendora landing page

React + Vite single-page site for spendora.me, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/
```

## Where to edit

- `src/content.js`: all page copy (leaks, pricing, FAQ, process steps).
- `src/config.js`: WhatsApp number (blank = button scrolls to the form) and contact email.
- `src/components/`: one file per section.
- `src/styles.css`: brand palette and layout.
- `public/CNAME`: custom domain for GitHub Pages.

## Notes

- The contact form has no backend. It opens a prefilled email to the contact address.
- Process timelines in `src/content.js` are placeholders until confirmed.
