# Sankar Catering

A premium, responsive catering website built with **Angular 22**, standalone components, signals and the modern `@if` / `@for` control flow. Frontend only: no backend, API, database, login, cart or payments.

## Pages
Home, About, Services, Menu (category and diet filters), Gallery (filters and lightbox), Contact (general message and catering enquiry with WhatsApp and email hand-off).

## Requirements
- Node.js 22.22.3+, 24.15+ or 26
- npm (comes with Node)

## Run locally (optional)
```
npm install
npm start      # http://localhost:4200
npm run build  # output in dist/
```
You do not need to run anything locally: the included GitHub Action (`.github/workflows/build.yml`) builds the project on every push, so you can check it in the repository's **Actions** tab.

## Customise
| What | Where |
|---|---|
| Phone, WhatsApp number, email, address, hours | `src/app/core/config/site.config.ts` |
| Services | `src/app/data/services.data.ts` |
| Menu dishes and categories | `src/app/data/menu.data.ts` |
| Gallery items | `src/app/data/gallery.data.ts` |
| Testimonials (sample text, replace before launch) | `src/app/data/testimonials.data.ts` |
| Colours and fonts | `src/styles.scss` (CSS variables at the top) |

### WhatsApp number
Set `whatsappNumber` in `site.config.ts` as country code plus number, digits only, e.g. `919876543210`.

### Using real photos
Food cards and gallery tiles show built-in illustrated plates until you add photos. Copy images into `public/images/` and add `image: 'images/your-photo.jpg'` to a dish or gallery entry.

### Forms
There is no server. The enquiry form opens WhatsApp or the visitor's email app with the details pre-filled; the visitor presses send there.

## Structure
```
src/app/
  core/        site config, services
  shared/      models, icon, food-art, section heading, page header
  layouts/     main layout (header, footer, WhatsApp button)
  pages/       home, about, services, menu, gallery, contact
  components/  service-card, dish-card, lightbox, cta-band
  data/        typed data files
```
Icons are Lucide icon paths inlined in `src/app/data/icons.data.ts` (no extra package).
