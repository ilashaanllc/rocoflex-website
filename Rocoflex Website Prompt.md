# Prompt for Claude Code: Rocoflex website

Build a production-ready, minimalist marketing website for **Rocoflex Design Studio** and get it ready to deploy on **Vercel**.

## 1. Source files in this project

Use these files as the only source of truth for content. Do not invent facts, clients, prices or contact details.

| File | What it contains | How to use it |
|---|---|---|
| `Logo Final.jpg` | Main logo (green bug emblem in a cream circle, "Rocoflex" wordmark, tagline "Graphic Design \| Packaging \| Promotional Merchandise") | Header, favicon, footer. Make a clean version with a transparent background (remove the off-white background) and export a cropped emblem-only version for the favicon. |
| `Name, logo, address, number.jpg` | Business-card style contact block | Contact details (see section 4). |
| `Rocoflex_Company_Profile.pdf` | About us, services, founder, selected clients, why Rocoflex, contact | Text for About Us and Company Profile pages. Also offered as a download. |
| `Catalogs/Alex Varga 2026_2027 .pdf` | Product catalog | Gallery + Downloads |
| `Catalogs/Andy Cartwright Collection 2026_2027 .pdf` | Product catalog | Gallery + Downloads |
| `Catalogs/Colour POP Collection 2026.pdf` | Product catalog (about 140 MB) | Gallery + Downloads |
| `Catalogs/Milestone Collection 2027.pdf` | Product catalog | Gallery + Downloads |

## 2. Tech stack

- Next.js (App Router) + TypeScript + Tailwind CSS.
- Static generation wherever possible; one serverless route for the quote form.
- `next/image` for every image (lazy loading, responsive sizes).
- Fully responsive (mobile first), accessible (semantic HTML, alt text, keyboard navigation, visible focus states, WCAG AA contrast).
- Basic SEO: page titles, meta descriptions, Open Graph image (logo), `sitemap.xml`, `robots.txt`.

## 3. Design direction

- **Minimalist**: lots of white space, a restrained grid, thin dividers, no clutter, subtle hover and fade-in transitions only.
- **Colours taken from the logo** (sampled from `Logo Final.jpg`; verify and adjust slightly if needed, then define them as Tailwind theme tokens):
  - Lime green (primary accent): `#9CBE45`
  - Olive green (darker accent, hover states, headings accents): `#687B2C`
  - Cream (section backgrounds, cards): `#F3EDD3`
  - Near-black (text, wordmark): `#262221`
  - White (main background): `#FFFFFF`
- Use green sparingly: buttons, links, active nav item, small accents. Body text stays near-black on white or cream. Check that green text meets contrast; use the olive tone for text-sized green.
- **Typography**: an elegant serif for headings that echoes the wordmark (e.g. Cormorant Garamond or Playfair Display) and a clean sans-serif for body text (e.g. Inter). Load via `next/font`.

## 4. Contact information (use exactly this)

- **Company**: Rocoflex LLC (the profile also says Rocoflex (Pvt) Ltd, founded in Harare, Zimbabwe)
- **Contact person**: Mini Katiyo, Creative Director
- **Address**: 15513 Northcreek Road, Fort Worth, Texas 76177, USA
  - Note: the business card image says "Taxes"; this is a typo. Use **Texas**.
- **Phone**: +1 (682) 324-8770, as a clickable `tel:+16823248770` link
- **Email**: no email address appears in any source file. Put it in a single config constant (`EMAIL = "info@rocoflex.com"` as a clearly marked **placeholder**) with a `TODO` comment, and list it in your final summary so I can replace it. Use it as a `mailto:` link everywhere.

Show address, phone and email in the footer on every page, and on the Contact / Request a Quote page.

## 5. Pages and navigation

Top navigation (sticky, minimal; collapses to a hamburger on mobile):
**Home · About Us · Company Profile · Gallery · Downloads · Request a Quote**

### Home
- Hero with the logo, the tagline "Graphic Design | Packaging | Promotional Merchandise", one short line about over 20 years of experience, and two buttons: "View Gallery" and "Request a Quote".
- Short services strip (4 items: Graphic design, Packaging, Corporate wear, Corporate gifts & promotional merchandise).
- A preview row of 4 collections (one cover image each) linking to the gallery filtered by that collection.
- A line stating **"We ship internationally."**

### About Us
Built from the company profile:
- Rocoflex is a design studio founded in Harare, Zimbabwe in 2004, with **over two decades of experience**; as of 2026 it is based in Fort Worth, Texas and continues to serve clients internationally.
- **Founded by Mini Katiyo**, a qualified graphic designer, who was a graphic design consultant at Art Corporation in Zimbabwe (1992–2001) before starting Rocoflex in 2004.
- **Selected clients**: Food and Agriculture Organization of the United Nations (FAO), Mr. Juicy, Spar, Amrod, "among other companies". Show these as a simple text-based client list (no third-party logos unless I supply them).
- "Why Rocoflex" section: experience, integrated services, international reach.
- **International shipping** mentioned clearly.

### Company Profile
- A clean web version of the full content of `Rocoflex_Company_Profile.pdf` (About, Services, Founder, Selected Clients, Why Rocoflex, Contact).
- An embedded PDF viewer or a prominent "Download company profile (PDF)" button.

### Gallery
- Extract product images from each catalog PDF (see section 6).
- Organise by collection: filter tabs/chips **All · Alex Varga · Andy Cartwright · Colour POP · Milestone**. Filter state should be in the URL (e.g. `/gallery?collection=milestone`) so the home page can link to a specific collection.
- Masonry or uniform responsive grid; each image has a small caption with its collection name.
- Click opens a lightbox (keyboard arrows, Esc to close, swipe on mobile) with next/previous within the current collection.
- Each collection section/tab shows a "Download this catalog" link.

### Downloads
- One card per catalog: cover thumbnail (page 1), collection name, year, file size, and a **Download PDF** button (`download` attribute).
- Also include the company profile PDF.

### Request a Quote
- Form fields: Full name*, Company, Email*, Phone, Country*, Collection(s) of interest (multi-select of the 4 collections + "Other"), Product name/code, Quantity, Required delivery date, "Branding/printing needed?" (yes/no), Message / questions*, optional file attachment (logo or artwork, max ~5 MB).
- Note on the page: **"We ship internationally. Tell us your country and we'll include shipping in your quote."**
- Client- and server-side validation, a honeypot field for spam, clear success and error states.
- Submit to a Next.js route handler (`/app/api/quote/route.ts`) that sends the enquiry by email using **Resend** (API key from `RESEND_API_KEY`, recipient from `QUOTE_TO_EMAIL`). Add a `.env.example`. If the env vars are missing, the route should fail gracefully with a helpful message rather than crash.
- Also show the address, phone and email beside the form for people who prefer to call.

### Footer (every page)
- Logo (small), address, phone, email, quick links to all pages.
- A clearly visible partner line: **"Proudly partnered with Amrod, South Africa."**
- "We ship internationally." and © current year Rocoflex.

## 6. Extracting gallery images from the catalogs

Write a reusable Node or Python script in `scripts/extract-catalog-images` (Python with PyMuPDF is fine) that:

1. Loops over every PDF in `Catalogs/` and maps each file to a collection slug: `alex-varga`, `andy-cartwright`, `colour-pop`, `milestone`.
2. Extracts the embedded product images from each PDF. Skip tiny images (e.g. under 300 px on the short side), logos, icons, repeated decorative images (dedupe by hash), and full-page backgrounds that are just colour or text.
3. If a catalog stores pages as flattened images (so products cannot be extracted individually), fall back to rendering each product page at ~150 DPI and use the rendered page instead.
4. Saves optimised **WebP** files (max ~1600 px on the long edge, quality ~80) into `public/gallery/<collection-slug>/`.
5. Also renders page 1 of each catalog as a cover thumbnail in `public/covers/`.
6. Generates `data/gallery.json`: `{ collection, slug, src, width, height, alt, page }`. Use the product name/code found in the text near the image on that page as the alt text when possible; otherwise "<Collection> product, page N".
7. Prints a summary (images per collection, skipped count).

Then **review the output**: open a sample from each collection and remove anything that isn't a product photo. Aim for a curated gallery (roughly 20–60 strong images per collection) rather than every fragment.

## 7. Catalog PDFs and file size

- **The catalogs must be offered exactly as the client supplied them: full original files, never compressed, split or edited.**
- Do **not** put the PDFs in `public/` or in the Git repo (Colour POP Collection 2026.pdf is about 140 MB, over Vercel's 100 MB static file limit, and it would bloat the repo).
- Host the original PDFs in external object storage and link to them. Default: **Vercel Blob** (public store). Write a one-off script `scripts/upload-catalogs` that uploads each original PDF with a clean, URL-safe name (e.g. `rocoflex-milestone-collection-2027.pdf`), with `Content-Disposition: attachment` and long cache headers, using multipart upload for large files and `BLOB_READ_WRITE_TOKEN` from the environment. Save the resulting URLs and file sizes in `data/catalogs.json`, which the Downloads and Gallery pages read.
- Keep the storage provider behind that JSON file so I can switch to Cloudflare R2 (or another host) later by changing only the URLs.
- Download cards show the file size and a note for large files, e.g. "Full catalog, 140 MB".
- The catalogs stay intact; only the gallery images (section 6) and the cover thumbnails are extracted copies, and those are the only catalog-derived files that go in `public/`.

## 8. Quality checks before you finish

- `npm run build` passes with no type or lint errors.
- Test on mobile, tablet and desktop widths.
- Lighthouse: aim for 90+ on Performance, Accessibility, Best Practices and SEO.
- Every page reachable from the nav; every download link works; gallery filters and lightbox work; the quote form validates and shows success/failure.
- No placeholder text left except the email placeholder flagged above.

## 9. Final summary I want from you

- How to run locally and deploy to Vercel.
- Which environment variables to set (`RESEND_API_KEY`, `QUOTE_TO_EMAIL`, `BLOB_READ_WRITE_TOKEN`).
- Number of gallery images per collection.
- Where the original catalog PDFs are hosted and how to re-run the upload script when the client sends new catalogs.
- Anything you couldn't confirm from the source files (at minimum: the company email address).
