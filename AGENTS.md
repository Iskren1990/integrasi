# integrasi

Marketing site for integrasi. Visual and structural baseline is [sgc.bg](https://sgc.bg/) (Sirius Group C). We recreate that site as a **working base**, then replace branding, copy, and assets until the product is integrasi — not a clone.

## Goal

1. Match sgc.bg **layout, IA, page inventory, UI chrome, spacing, and behavior** so later edits have a complete surface to change.
2. Keep **logo, photography, and body copy as a replaceable content layer**. Do not treat third-party brand assets as ours. Upcoming work swaps logo, text, colors, and imagery until the site is clearly integrasi.
3. Ship a **responsive, mobile-first, SEO-ready** site.

## Tech stack (required)

- **Server:** Express (Node.js). Serves the app (Vue SSR), contact form, sitemap, robots.txt.
- **Frontend:** Vue 3 + Vue Router + Vite. JavaScript (not TypeScript unless asked).
- **SEO:** real HTML per route via SSR. Unique title, description, canonical, Open Graph, Twitter cards, JSON-LD (Organization / WebSite / WebPage / BreadcrumbList), semantic H1 + breadcrumbs, sitemap.xml, robots.txt, `hreflang` alternates. Unknown routes return HTTP 404 with noindex. Trailing slashes 301 to the canonical path. Do not ship a client-only SPA with empty shells.
- **i18n:** Bulgarian first (unprefixed URLs), English under `/en`. Copy lives in `content/bg/` and `content/en/`; shared company data in `content/shared.json`; path table in `content/routes.json`. Language switcher in the header. Do not add vue-i18n unless asked.
- **Responsive:** desktop, tablet, phone. Nav collapses to a menu under ~992px. Touch-friendly controls. No horizontal scroll.

## Repo layout

```
server/                 # Express, same shape as Torrentee_API
  index.js
  config/               # variables, express, app, .env.example
  routes/
  controllers/
  middleware/
  utils/
client/                 # Vue 3 official (create-vue) + torrent-app extras
  src/components/
  src/views/
  src/router/
  src/assets/
  src/services/         # like torrent-app
  src/config/
content/                # locales, routes, shared + bg/ and en/ copy
client/public/local-brand/   # gitignored image slots for local preview
```

Run: `npm run dev` (http://localhost:3001) · `npm run build` · `npm start`

## Reference layout (sgc.bg)

Use this as the **UI skeleton**, not as a source of logos, photos, or long-form copy.

**Header:** logo left · uppercase nav right · white bar  
**Home:** full-width hero · two login-style buttons · two-column about blurb (title | green left-border text) · dark footer  
**Inner pages:** breadcrumb · large serif H1 · long content column · same header/footer  
**Footer:** address · contacts · links (За нас, Връзка с нас, Поверителност, Новини) · social · copyright

**Nav**

- Начало
- За нас
- Сертификация → Процедура на сертифициране, Защо ние?
- Консултация → Какво е система за управление, Управление на системи, Интеграция на системи, Вътрешен одит, Преработка на системи, Защо ни е консултантска услуга
- Стандарти
- Контрагенти (+ industry categories)
- Контакти

**Tokens (baseline; replace when integrasi branding lands)**

- Page: white
- Body: `#2B2B2B`
- Nav: uppercase, ~14px, weight 600, near-black
- CTA buttons: `#367BC8`, white text, 4px radius
- About accent: thin green left bar
- Footer: near-black bar, light text
- Fonts: Poppins body, Arial/system for nav, serif for inner H1

## Content layer

Company name, tagline, logo, hero, phones, address, email, and article text live in `content/` plus `client/public/local-brand/` for images. Pages must not hardcode long copy. Rebranding = edit content + assets, not rewrite every view.

**Languages:** `bg` is the default locale (paths like `/za-nas`). `en` is second (`/en/about`). Adding a locale means a new `content/<code>/` folder, a row in `locales.json`, and paths in `routes.json`. Each HTML response sets `lang`, `hreflang` (including `x-default` → Bulgarian), and `og:locale`.

Until integrasi assets exist, use **labeled placeholders** in the same slots. Optional local preview files go in `client/public/local-brand/` (gitignored). Do not download or commit sgc.bg logo files, hero photos, or dump their page copy into the repo.

## Do not

- Copy or commit third-party logos, photographs, or substantial verbatim page copy from sgc.bg.
- Change stack away from Express + Vue without an explicit request.
- Add a real auth portal until asked (the reference “login” buttons were file-share links).
- Skip mobile or SEO when adding a page.
- Add Mongo/JWT unless asked (v1 is static pages + contact form).

## Upcoming modifications (expected)

Replace logo, company name, tagline, copy, colors, imagery, and contact details. Add integrasi-specific pages/features after the base layout is in place. Keep the layout working at each step.
