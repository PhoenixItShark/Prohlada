# PROHLADA — Industrial Refrigeration Landing

Single-page landing for an industrial refrigeration and freezing equipment manufacturer. Built with React, Vite, Tailwind CSS, Framer Motion, and react-i18next.

## Stack

- **React 18** + **Vite 5**
- **Tailwind CSS** — Industrial Clean design system
- **Framer Motion** — Subtle, professional transitions
- **Lucide React** — Minimal, technical icon set
- **i18next** + **react-i18next** — UA (default) / RU / EN

## Structure

```
src/
  components/    Navigation, Hero, Products, Benefits, Contact, Footer, Logo
  data/          products.js, benefits.js  ← add models here
  locales/       ua.json, ru.json, en.json
  i18n.js        i18next configuration
  App.jsx
  main.jsx
  index.css
```

## Scripts

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run preview
```

## Adding a new product model

Edit `src/data/products.js`:

```js
export const PRODUCTS = [
  // ...existing models
  {
    id: 'newModel',          // matches i18n key in locales/*.json
    icon: 'Snowflake',       // any Lucide icon name
    specs: [
      { key: 'temp',   value: '−18°C … −22°C' },
      { key: 'volume', value: '1 000 л' },
      { key: 'power',  value: '2.1 кВт·год' },
      { key: 'use',    value: '...' },
    ],
  },
]
```

Then add the corresponding translations under `products.items.newModel.*` in all three locale files.

## Adding a benefit

Same pattern — extend `src/data/benefits.js` and add `benefits.items.<id>` in each locale.

## Language detection

The active language is persisted in `localStorage` under the `prohlada.lang` key. The default is **Ukrainian (UA)**.
