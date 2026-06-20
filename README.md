# Creative Crows Technologies — Website

A modern, premium, fully responsive rebuild of [creativecrows.com](https://creativecrows.com),
built with **React + Vite + Tailwind CSS** (plain JSX).

## ✨ Features

- **Premium dark UI** with gradient accents and a custom design system
- **Smooth animations & scroll effects** via Framer Motion (reveal-on-scroll, animated hero, counters)
- **Auto-scrolling client logo marquee** (pauses on hover, seamless infinite loop)
- **Auto-playing testimonial carousel** with manual controls
- **Filterable project portfolio** with animated layout transitions
- **Fully responsive & mobile-first**, with a slide-down mobile menu
- **Performance optimized**: route-level lazy loading, code-split vendor chunks, skeleton screens, lazy images
- **Accessible**: keyboard focus styles, reduced-motion support, semantic markup
- **Animated stat counters** that count up when scrolled into view
- **Chatbot widget placeholder** — UI is ready; AI integration is wired in later (currently routes users to Contact)

## 🛠 Tech Stack

| Purpose         | Library            |
| --------------- | ------------------ |
| Framework       | React 18           |
| Build tool      | Vite               |
| Styling         | Tailwind CSS       |
| Animation       | Framer Motion      |
| Routing         | React Router       |
| Icons           | lucide-react       |

## 🚀 Getting Started

```bash
npm install      # install dependencies
npm run dev      # start dev server (http://localhost:5173)
npm run build    # production build -> dist/
npm run preview  # preview the production build locally
```

## 📁 Project Structure

```
src/
├── components/        # Reusable UI (Navbar, Footer, Hero, cards, carousels, chatbot…)
├── data/              # Site content — edit these to update text/services/projects/clients
│   ├── company.js     # Contact info, offices, stats (single source of truth)
│   ├── services.js
│   ├── projects.js
│   ├── clients.js
│   └── testimonials.js
├── pages/             # Route pages (Home, Services, Projects, About, Contact, NotFound)
├── App.jsx            # Router + lazy-loaded routes
├── main.jsx           # Entry point
└── index.css          # Tailwind layers + design-system utility classes
```

## ✏️ Updating Content

All content lives in `src/data/`. To change services, projects, clients, testimonials or
contact details, edit the relevant file — no component changes needed.

**Adding real images/logos:** drop files into `public/` (e.g. `public/clients/`,
`public/projects/`) and set the `logo` / `image` path in the corresponding data file.
Until then, tasteful gradient placeholders and text badges are shown automatically.

## 🤖 Chatbot (coming later)

The floating chat widget (`src/components/ChatbotWidget.jsx`) currently shows a friendly
panel that routes users to the Contact page. To make it intelligent later, replace the
static panel with calls to your AI endpoint and stream replies into state — keeping the
Contact fallback for low-confidence answers.

## ☁️ Deployment

- **Vercel:** zero-config — `vercel.json` already includes the SPA rewrite.
- **Netlify:** `public/_redirects` handles SPA routing.
- Any static host: serve `dist/` and route all paths to `index.html`.
