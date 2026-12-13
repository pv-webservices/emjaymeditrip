# Emjay Meditrip

Static Astro business website for an India-based medical tourism consultancy. The 2026 redesign keeps the original logo, colours, routes and content, with a full-bleed photographic hero, a specialties bento grid, a four-step journey, a services section, a hospital section and an enquiry band. Type is Literata (editorial serif) with Atkinson Hyperlegible Next (body), chosen so numerals such as 1 are never confused with I or l. Both fonts are self-hosted. Interactions use CSS plus one small script: a sticky header, a right-side mobile drawer (native `<dialog>`), the desktop mega menu, below-the-fold reveals and lazy maps. All motion respects `prefers-reduced-motion`.

## Run locally

Requires Node.js 22.23.4 or newer. Run these commands to install dependencies and preview the build.

```sh
npm ci
npm run check
npm run build
npm run preview
```

Use `npm run dev` during development. The production build writes to `dist/`.

## Page list

| Area | Routes |
| --- | --- |
| Main pages | `/`, `/about`, `/howwework`, `/hospitals`, `/doctors`, `/patient-services`, `/partner-with-us`, `/faq`, `/contact`, `/free-medical-opinion` |
| Treatment directory | `/treatments` |
| Specialties | Fifteen pages at `/treatments/<slug>`. Their content (overview, conditions, procedures, tests, typical stay, why India, FAQs and the SEO title and description) lives in `src/data/treatment-content/`; `src/data/treatments.ts` sets the order |
| Legal | `/privacy-policy`, `/terms-and-conditions`, `/disclaimer` |
| Other | Custom 404, `/sitemap.xml`, `/robots.txt` |

## Hospitals and doctors

- `/hospitals` lists the six hospital groups with the specialties we have doctors for. Each links to the matching doctors.
- `/doctors` lists doctors by specialty, with a specialty and a hospital filter. It can be linked to directly, for example `/doctors?hospital=medanta#cardiology`. Each treatment page links to its own specialty.
- The data is in `src/data/doctors/`, one file per hospital. It was compiled from each hospital's public website in December 2026: name, designation, campus, and qualifications or years of experience. It holds a selection of the most senior doctors listed for each specialty, with no photos or biographies. A specialty is left out where a hospital lists no one for it. The build fails if a row has an unknown specialty or a doctor is listed twice.
- **Before release, ask each hospital to confirm its list.** Doctors move and titles change. When you update a file, change `LISTINGS_CHECKED` in `src/data/doctors/index.ts`, which is the date shown on the page.

## Enquiry form (WhatsApp or email)

The patient enquiry form (homepage, `/ar`, `/ru` and `/free-medical-opinion`) has two submit buttons. The form takes no file uploads.

- **Send via WhatsApp** opens WhatsApp with the enquiry filled in, in English labels, and the visitor presses send. It needs no setup.
- **Send via Email** posts the form to `POST /api/enquiry`, the Vercel serverless function in `api/enquiry.ts`. It validates the fields and emails the enquiry to the team over SMTP, with Reply-To set to the patient. The form reports success only after the mail server accepts the message.

- **Setup:** add `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER` and `SMTP_PASS` (and optionally `ENQUIRY_TO` and `ENQUIRY_FROM`) under Vercel → Settings → Environment Variables, then redeploy. For Gmail, use `smtp.gmail.com`, port `465`, the Gmail address and an App Password (this needs 2-Step Verification). Until these are set, the endpoint answers `503 not_configured` and the form shows an error that points visitors to the WhatsApp button.
- **Check:** `GET /api/enquiry` returns `{"configured": true}` once the variables are in place.
- **Protection:** same-origin check, honeypot field, field validation, a 64 KB body limit, a per-instance rate limit (5 per 10 minutes per IP) and no logging of personal or medical details.
- **Tests:** `npm test` runs `tests/enquiry.test.ts`, which covers validation, body size, origin, honeypot, rate limiting and mail failure with a fake mail sender.

The partnership form still opens pre-filled in WhatsApp or the visitor's email app.

## Release checks

- Confirm the scope and evidence for the reported experience, ISO 9001:2015 certification, MSME registration, and applicable NABH/JCI accreditation at individual hospital campuses. Approve current hospital relationships and permission to use any partner names, marks and photographs. The site currently uses confirmed service and location facts.
- Review privacy, terms and medical disclaimer text against actual data handling, provider sharing, retention and contact practices. The legal pages are published; have them reviewed by a lawyer. The default review build emits page-level `noindex` and omits the sitemap directive from robots.txt. Set `PUBLIC_SITE_INDEXABLE=true` for the approved release.
- **Vercel:** `vercel.json` enables `cleanUrls` (the build writes `about.html` and similar, while links are extensionless), the 301 redirects and the security and cache headers. Vercel ignores `_redirects` and `_headers`. The build fails if `vercel.json` redirects drift from `src/data/redirects.mjs`.
- Serve `dist/` with HTTPS, extensionless URLs and a 404 response using `404.html`. The site uses the current site’s `https://www.emjaymeditrip.com` canonical host. Confirm the preferred host and HTTPS redirect at deployment.
- Configure HTTP 301s from `dist/_redirects` where the host supports that format, or port the rules from `src/data/redirects.mjs`. Current main pages keep their paths. Legacy treatment, service, partner-hospital and policy URLs with direct equivalents have explicit rules. Review other legacy URLs before cutover, including gallery, blog, partner intake, refund policy, and legacy specialties that have no equivalent in the approved brief. The static redirect HTML for migrated pages is a fallback where the host has yet to apply HTTP redirects.
- Apply the security and cache headers in `dist/_headers` using the active host’s syntax. Verify the host’s redirects, headers, 404, robots, sitemap and the approved integration on the deployed domain.

## Hero video

The homepage hero is a muted, looping video. The client's source is kept in `media-source/hero-source.mp4`, outside `public/`, so it is never deployed. `npm run video` (scripts/video/encode.mjs, which needs ffmpeg with libsvtav1 and libx264) encodes it without audio:

- `public/video/hero-desktop.{av1.mp4,mp4}` holds the full 16:9 frame at 1280×720 (about 450 KB as AV1, about 610 KB as H.264).
- `public/video/hero-mobile.{av1.mp4,mp4}` holds an 872×720 crop framed on the people, for phones up to 700px wide (about 400 KB as AV1).
- `public/images/hero-poster-*.webp` are first-frame posters. The poster is the largest contentful paint. The script loads the video after the `load` event and fades it in once it plays.

Phones and visitors with Data Saver or reduced-motion settings keep the poster instead of the video. The video pauses off-screen, and a visible button pauses and resumes it.

## Image generation (server-side only)

`npm run images` runs `scripts/images/generate.mjs` in Node. It reads `OPENAI_API_KEY` from the environment or a local `.env`. The key is never sent to the browser and never bundled.

- `scripts/images/config.mjs` holds the model names (`gpt-image-2.5-flare` default, `gpt-image-2.5-sunburst` premium), quality tiers, sizes and the automatic routing function. Each setting can be overridden with the `IMAGE_*` environment variables listed in `.env.example`.
- `scripts/images/manifest.mjs` lists each generated image with its purpose, placement, orientation and prompt. There are four: `hero-welcome` (Sunburst, high), `coordinator` (Flare, high), `stay` (Sunburst, medium) and `review` (Flare, high).
- Raw PNGs go to `.image-cache/`, which is gitignored. Optimized WebP renditions go to `public/images/<name>-<width>.webp`.
- Useful flags: `--only=name`, `--force`, `--optimize-only`, and `--escalate=name`, which re-runs a task on the premium model.

## Imagery

The source logo is supplied in `public/emjay-meditrip-logo.webp`. The smaller brand mark and favicon are derived from that file. Photography in `public/images/` was generated for the site, including the generic hospital exterior. The redesign adds the four images listed above and reuses all existing specialty and support photos. The social links (Instagram, Facebook, X, YouTube) are set in `src/data/site.ts`. A company-specific LinkedIn profile URL is pending. The homepage air ambulance photo and the three newest specialty photos are generated from `scripts/images/manifest.mjs`. The Hospitals page and the homepage show six hospital groups (`src/data/hospitals.ts`) with the client-supplied logos in `public/images/logos/`. They are not linked to the hospitals’ own websites.

## Local verification

- `astro check` reported 0 errors, 0 warnings and 0 hints, and the production build completed.
- A link and asset check across all 35 generated HTML files found 0 broken internal links, images, srcset entries or anchors.
- In Chromium, none of the 22 routes (21 content pages and the 404) overflowed horizontally at 320, 390, 768 or 1024px.
- The mobile drawer (open, Treatments accordion, close, scroll position), the desktop mega menu, the themed select, and the WhatsApp form hand-off were checked in a browser.
- Axe and Lighthouse have not been re-run since the redesign. The figures from the previous design no longer apply.

## Languages

- **Translator:** the language picker (topbar and mobile menu) offers about 100 languages through the Google Translate element. The list, with the most likely patient languages first, is in `src/data/languages.ts`. The Google script loads only after a visitor picks a language other than English. The choice is kept in Google's `googtrans` cookie. The widget runs an inline script in a sandboxed frame, so the CSP in `vercel.json` and `public/_headers` includes `'unsafe-inline'` in `script-src`, plus the Google Translate hosts. Without it the widget loads but translates nothing.
- **Arabic and Russian homepages:** `/ar` (right-to-left, Noto Naskh Arabic font) and `/ru` are hand-translated homepages to share with clients. Their text is in `src/i18n/home.ts`, `src/i18n/chrome.ts` (header, footer, treatment names) and `src/i18n/forms.ts` (enquiry form). All three homepages render from `src/components/HomePage.astro` and link to each other with `hreflang`. Picking Arabic or Russian on the English homepage opens the dedicated page. From `/ar` or `/ru`, the English inner pages open machine-translated into that language.
