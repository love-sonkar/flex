# YUVRAJ ADVERTISING & FLEX PRINTING – Vite + React site

## Run
```
npm install
npm run dev      # local preview
npm run build    # production build in dist/
```

## Where things live
- `src/data/business.js` – phone number, WhatsApp message texts
- `src/data/services.js` – hero image, the 3 service cards, the 4-image strip
- `src/data/guide.js`, `faq.js`, `reviews.js`, `navigation.js` – page content
- `src/utils/whatsapp.js` – the only place WhatsApp URLs are built
- `src/components/` – one component per section; `src/styles/global.css` – all styles
- `index.html` – SEO meta, Open Graph, LocalBusiness JSON-LD; `public/robots.txt`

## Portfolio images
1. Put photos in `public/images/` (e.g. `public/images/banner1.jpg`).
2. In `src/data/services.js`, change `image:null` to `image:'/images/banner1.jpg'` for the hero, a service, or a strip item. Set `ratio` (e.g. `'4/3'`) to change the crop. Add a meaningful `alt`.

## Add real reviews
In `src/data/reviews.js` add `{name:'Customer name', text:'Their words', rating:5}` (rating optional). The "Your experience could be featured here" card disappears automatically. Only add reviews customers actually gave.

## Before going live
- Replace `https://example.com/` (canonical, og:url) in `index.html` with the real domain.
- Add street address / opening hours / Instagram only when the owner supplies them.
- Add a `sitemap.xml` and update `robots.txt`.

## Portfolio gallery (Our Work)
Images live in `public/images/portfolio/` and are registered in `src/data/portfolio.js`. To add a project: copy the image there (WebP/JPG, about 1400px on the long side), then add `{ id, title, image: '/images/portfolio/name.webp', alt: 'what the image shows', ratio: 'width/height' }`. The gallery and lightbox update automatically.

## Sample reviews and map
- `src/data/reviews.js` currently holds **dummy Hindi reviews** (flagged `dummy:true`) shown in a scrolling marquee with a small "sample reviews" note. Replace them with real reviews before launch. Showing invented reviews as real can mislead customers.
- The Google Map and "Get Directions" link use `mapUrl` / `mapEmbed` in `src/data/business.js`.
