# jackclauss.com

Portfolio site built with [Next.js](https://nextjs.org) and hosted on Vercel. Every change pushed to the `main` branch on GitHub goes live automatically.

## Adding or changing work

Everything about the galleries lives in **`lib/galleries.ts`**. The instructions are at the top of that file:

1. Put images in `public/work/<slug>/` (full-resolution JPGs are fine; the site makes smaller copies for phones automatically).
2. Add or edit the matching block in `lib/galleries.ts`. Menu order and image order follow that file.
3. Captions are optional: `{ src, title, year, details }`.

The desktop sidebar and the phone menu both read from that one list, so a new gallery shows up in both.

## Other files

- `app/page.tsx`: home page image (`public/home.jpeg`)
- `app/contact/page.tsx`: contact text
- `app/globals.css`: all styling (desktop first, phone rules under `@media (max-width: 720px)`)
- `components/GalleryViewer.tsx`: the image viewer (desktop: ← / ↑ grid / → click zones and arrow keys; phone: one long scroll)
- `components/MobileHeader.tsx`: phone header and the grey drop-down menu
- `app/fonts/`: Zen Old Mincho, the site's typeface (SIL Open Font License)

## Running it locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
