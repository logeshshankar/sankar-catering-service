# Sankar Catering

A premium, responsive catering website built with **Angular 22**, standalone components, signals and the modern `@if` / `@for` control flow. The site is frontend-first: no database, login, cart or payments. An optional Vercel function can email enquiries, and a WhatsApp/email hand-off is always available as a fallback.

## Pages

Home, About, Services, Menu (category and diet filters), Gallery (filters and lightbox), Contact (direct enquiry plus WhatsApp, email and copy fallbacks) and a 404 page.

## Requirements

- Node.js 22.22.3+, 24.15+ or 26
- npm (comes with Node)

## Run locally

```
npm ci
npm start      # http://localhost:4200
npm run build  # output in dist/
npm run lint
npm run e2e    # Playwright smoke tests
```

For the first browser run:

```
npx playwright install chromium
```

## Customise

| What                                                            | Where                                        |
| --------------------------------------------------------------- | -------------------------------------------- |
| Phone, WhatsApp number, email, address, hours, enquiry endpoint | `src/app/core/config/site.config.ts`         |
| Services                                                        | `src/app/data/services.data.ts`              |
| Menu dishes and categories                                      | `src/app/data/menu.data.ts`                  |
| Gallery items                                                   | `src/app/data/gallery.data.ts`               |
| Testimonials (sample text, replace before launch)               | `src/app/data/testimonials.data.ts`          |
| Colours and fonts                                               | `src/styles.scss` (CSS variables at the top) |
| Deployment headers, CSP, caching                                | `vercel.json`                                |
| Optional enquiry delivery                                       | `api/enquiry.js`                             |

### WhatsApp number

Set `whatsappNumber` in `site.config.ts` as country code plus number, digits only, e.g. `919876543210`.

### Photos

The site ships with optimised WebP photos in `public/images/`. Each photo has a `-800.webp` companion used by the browser's `srcset`:

```
public/images/wedding-feast.webp       # 1200px wide
public/images/wedding-feast-800.webp   # 800px wide
```

To add or replace a photo:

1. Put the full-size WebP and its 800px version in `public/images/`.
2. Set `image: 'images/your-photo.webp'` on a dish, gallery item or service.
3. Keep the file name in the `foo.webp` / `foo-800.webp` pattern so `FoodArt` can build the `srcset`.

The hero image is also preloaded in `src/index.html`; update that preload if you change the hero photo.

### Forms

The enquiry form posts to `/api/enquiry`. Configure **one** of these in the Vercel project environment:

- `ENQUIRY_WEBHOOK_URL` — forwards the enquiry as JSON to Zapier, Make, Formspree, or your own API.
- `RESEND_API_KEY` with `ENQUIRY_TO` and optional `ENQUIRY_FROM` — sends the enquiry by email through Resend.

Without either variable, the endpoint returns a clear "not configured" response and the visitor can use WhatsApp, email, or **Copy details**. The form includes a honeypot field, length limits and server-side validation.

### Analytics

Vercel Web Analytics is enabled through `@vercel/analytics`. It is skipped on `localhost` and `127.0.0.1`. Enable Web Analytics in the Vercel dashboard to collect page views.

Custom events currently tracked:

- `phone_click`, `email_click` — footer contact links
- `whatsapp_click` — floating button and CTA band
- `service_enquiry` — service card enquiry links
- `enquiry_submit`, `enquiry_whatsapp`, `enquiry_email`, `enquiry_copy`
- `message_email`, `message_copy`

### Deployment

`vercel.json` runs `npm ci`, serves `dist/catering-website/browser`, adds a Content Security Policy, security headers and cache rules, and rewrites unknown paths to the SPA. The GitHub Action also runs `npm ci`, lint and build on every push.

The 404 page is user-facing only; because this is a single-page app, the host still returns HTTP 200 for unknown paths. Prerendering or server-side rendering would be needed for a true 404 status.

## Structure

```
api/           optional Vercel enquiry function
e2e/           Playwright smoke tests
src/app/
  core/        site config, analytics and enquiry services
  shared/      models, icon, food-art, section heading, page header
  layouts/     main layout (header, footer, WhatsApp button)
  pages/       home, about, services, menu, gallery, contact, not-found
  components/  service-card, dish-card, lightbox, cta-band
  data/        typed data files
```

Icons are Lucide icon paths inlined in `src/app/data/icons.data.ts` (no extra package).
