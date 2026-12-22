# Rocoflex Design Studio website

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4. All pages are statically
prerendered; the only server code is the quote form route (`app/api/quote/route.ts`).

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in the values you have (see below)
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Checks: `npm run lint`, `npm run typecheck`, `npm run build`.

## Environment variables

| Variable | Needed for | Notes |
|---|---|---|
| `RESEND_API_KEY` | Quote form | From resend.com. Without it the form shows a "please call or email us" message instead of crashing. |
| `QUOTE_TO_EMAIL` | Quote form | Recipient(s), comma-separated. |
| `QUOTE_FROM_EMAIL` | Quote form (optional) | Sender on a domain verified in Resend. Defaults to `onboarding@resend.dev`, which only delivers to your own Resend account email. |
| `BLOB_READ_WRITE_TOKEN` | `npm run upload-catalogs` only | Vercel Blob store token. Not needed by the running site. |
| `NEXT_PUBLIC_SITE_URL` | SEO (optional) | e.g. `https://www.rocoflexusa.com`. Defaults to the Vercel production URL. |

## Deploy to Vercel

1. Push this folder to a Git repository (`Catalogs/` and the original PDFs are git-ignored on purpose).
2. Import the repo in Vercel (framework: Next.js, default settings).
3. Add the environment variables above under Project → Settings → Environment Variables.
4. Upload the catalogs (next section) and commit the updated `data/catalogs.json`.

## Catalog PDFs (hosted on Vercel Blob)

The original catalogs are never put in `public/` or Git (Colour POP is ~134 MB, above
Vercel's static file limit). They are uploaded unmodified to Vercel Blob:

1. Vercel dashboard → Storage → Create → Blob (public). Connect it to the project and copy
   `BLOB_READ_WRITE_TOKEN` into `.env.local` (or run `vercel env pull .env.local`).
2. `npm run upload-catalogs` (or `npm run upload-catalogs -- milestone` for one file;
   `-- --dry-run` checks files and sizes without uploading).
3. The script writes the download URLs and file sizes into `data/catalogs.json`. Commit and redeploy.

Files are stored as e.g. `rocoflex-milestone-collection-2027.pdf`, with a 1-year cache and multipart
upload. The saved URL is Blob's `downloadUrl`, served with `Content-Disposition: attachment`.

**Exception:** the Andy Cartwright catalog is served from `public/downloads/`. It is a copy of the
original with the supplier's product links removed; do not re-upload the original.

**Switching host (e.g. Cloudflare R2):** upload the files there and replace the `url` values in
`data/catalogs.json`. Nothing else changes.

### When the client sends new catalogs

1. Put the PDF in `Catalogs/`.
2. New collection? Add an entry to `data/catalogs.json` (slug, name, title, year, sourceFile, fileName),
   add the slug to `CollectionSlug` in `lib/catalogs.ts`,
   and add a filename keyword to `COLLECTIONS` in `scripts/extract-catalog-images/extract.py`.
   Updated catalog? Just update `sourceFile`/`year`/`fileName` in `data/catalogs.json`.
3. `npm run extract-images -- <slug>` to regenerate that collection's gallery images and cover.
4. Update that collection in `clean.json` and run `clean.py` (see below). Review `public/gallery/<slug>/`, add unwanted images to `scripts/extract-catalog-images/curation.json`, re-run.
5. `npm run upload-catalogs -- <slug>`, then commit and deploy.

## Gallery images

`scripts/extract-catalog-images/extract.py` (Python 3 + PyMuPDF + Pillow,
`pip install -r scripts/extract-catalog-images/requirements.txt`):

- exports large embedded photos where the PDF has them (Andy Cartwright, parts of the others);
- falls back to rendering the page at 150 DPI where the PDF was flattened into image tiles
  (the Alex Varga, Colour POP and Milestone files were printed via iOS, so most of their pages are rendered);
- skips covers, tiny images, plain/text-only results, and exact or near duplicates;
- applies the manual review list in `curation.json`;
- writes WebP (≤1600 px, q80) to `public/gallery/<slug>/`, covers to `public/covers/`, and `data/gallery.json`.

Alt text uses the product name and code from the PDF text where available
(Andy Cartwright, Milestone). Otherwise it is "<Collection> product, page N".

Then run `python scripts/extract-catalog-images/clean.py`. Following `clean.json`, it drops
spec-sheet pages, joins double-page photos and crops away frames, spec panels and captions.
Run it every time after `extract-images`; the site uses the resulting `-clean` images.

## Logo and icons

`python scripts/brand/make-logo.py` rebuilds `public/brand/*.png` (transparent logo, wordmark,
emblem), `app/icon.png`, `app/favicon.ico`, `app/apple-icon.png` and `public/og-image.png`
from `Logo Final.jpg`. `python scripts/brand/make-wordmark-svg.py` traces the header logo
to `public/brand/logo-wordmark.svg`.

## Content

Company details live in `lib/site.ts`. The email
(`info@rocoflexusa.com`) is set there too and updates everywhere. Do not name suppliers on the site.
