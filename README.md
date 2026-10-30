# Harsh Portfolio

React conversion of the original cyber security and software developer portfolio. All nine page sections, responsive styles, contact links, Matrix background, custom cursor, typewriter, scroll reveals, and uptime clock are preserved.

## Development

Use Node.js 20.19+ or 22.12+ (Node 24 is supported).

```sh
npm ci
npm run dev
```

## Production

```sh
npm run build
npm run preview
```

Vite writes the production site to `dist/`. Vercel is configured to build the React application and serve that directory, with a fallback to `index.html`.

## Source

- `src/App.jsx`: page composition and scroll reveals
- `src/components/`: page sections and interactive effects
- `src/styles.css`: original responsive styling
- `src/main.jsx`: React entry point

Animations clean up listeners, timers, and observers when unmounted, including React Strict Mode development checks. Google Fonts is optional; fallback fonts work without it. No backend or environment variables are required.
