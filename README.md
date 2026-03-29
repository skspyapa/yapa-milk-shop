# Yapa Milk Shop (React + TypeScript + Vite)

This project is a static React website built with Vite and TypeScript. It contains pages for Home, Services, Products, About, and Contact.

## 📁 Folder structure

- `src/`
  - `main.tsx`: React app entry point. Mounts `<App />` to `#root`.
  - `App.tsx`: Main component with page components and React Router routes.
  - `App.css`: Visual styles for layout, navigation, cards, hero section, and responsive behavior.
  - `index.css`: Global base styles, resets, and theme definitions.
- `public/`
  - Static assets served directly (e.g. `milk-hero.svg`, `farm.svg`).
- `dist/` (generated)
  - Production build output for deployment.
- `package.json`:
  - Scripts: `dev`, `build`, `preview`, `lint`.
  - Dependencies: `react`, `react-dom`, `react-router-dom`.
- `vite.config.ts`: Vite project configuration.

## 🧩 How the app runs

1. `npm install`
   - Installs dependencies including React and router.
2. `npm run dev`
   - Starts Vite dev server with HMR. Opens at `http://localhost:5174`.
3. `main.tsx`
   - Renders `<App />` in the DOM:

```tsx
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

4. `App.tsx`
   - Uses `react-router-dom` for navigation.
   - Defines in-file components: `Home`, `Services`, `Products`, `About`, `Contact`.
   - Routes:
     - `/` => `Home`
     - `/services` => `Services`
     - `/products` => `Products`
     - `/about` => `About`
     - `/contact` => `Contact`

5. `App.css`
   - Styles all pages, top nav, hero card, products/services cards, about/contact sections.

## 🛠️ Build flow

- `npm run build`
  - Runs `tsc -b` (TypeScript type check + transpile)
  - Runs `vite build` (bundles + minifies files into `dist/`)
- `npm run preview`
  - Serves production bundle locally for final testing.

## 🔁 Request/Render flow

- No API requests in this starter app (static content).
- Page transitions are client-side via `react-router-dom`.
- Images load from `public/` path (e.g. `/milk-hero.svg`).

## 🧭 Understanding any page component

Each numeric page component is a function returning JSX:

```tsx
const Services = () => (
  <div className="page">
    <h1 className="section-title">Our Services</h1>
    <div className="card-grid"> ... </div>
  </div>
)
```

Styles are applied via class names in `App.css`.

## ➕ Fast setup

1. `npm install`
2. `npm run dev`
3. Open `http://localhost:5174`
4. Edit `src/App.tsx`/`src/App.css` and refresh (HMR auto-updates).

## 💡 Deployment

For static hosting (S3, Netlify, Vercel):
- Run `npm run build`
- Upload/serve content from `dist/`
- Use `index.html` as SPA fallback for routes (bucket rewrite in S3/CloudFront)

---

## 🧾 File-by-file summary

- `public/milk-hero.svg` - Hero image used on Home page.
- `public/farm.svg` - Image used on About page.
- `src/main.tsx` - App bootstrap, renders `<App />` into `#root`.
- `src/App.tsx` - Main app component and route definitions.
- `src/App.css` - Component styles and responsive layout.
- `src/index.css` - Base resets, typography, global style variables.
- `package.json` - Scripts and dependencies.
- `tsconfig.json` / `tsconfig.app.json` / `tsconfig.node.json` - TypeScript compiler configuration.
- `vite.config.ts` - Vite build behavior.
- `eslint.config.js` - Lint rules.

If you're new to React, here are the key concepts to grow from this example:
- Component: reusable function returning UI (`Home`, `About`, etc.)
- JSX: HTML-like code in JS
- Router: controls current page by URL
- State: this project has none now, but use `useState()` for interactive features.

You’re in a great place to keep building. 🚀