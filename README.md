# Nopee Project — IT Services website

SEO-first static site (Next.js 14 App Router, `output: 'export'`) for
https://nopeeproject.web.id — hosted on GitHub Pages.

No company/PT: just MiBeng and his staff/team. Based in Green Lake City,
Puri, Jakarta Barat, Indonesia.

## Pages (14)

- `/` Home — hero, 9 services, Smart Factory teaser, why us, process
- `/services` — all 9 services
- `/services/software-development`, `/services/website-digital-platform`,
  `/services/hardware-it-infrastructure`, `/services/network-connectivity`,
  `/services/cloud-server`, `/services/managed-it`,
  `/services/data-business-solutions`, `/services/it-consulting`,
  `/services/smart-factory`
- `/solutions/smart-factory` — flagship ice-factory system case study
  (sells the system, not ice)
- `/about`, `/contact` (form opens WhatsApp, no backend)

## SEO

- Per-page `<title>` (`… | Nopee Project`), meta description, canonical,
  Open Graph + Twitter cards (og:image `/logo.webp`)
- JSON-LD: ProfessionalService on home, Service on each service page
- `sitemap.xml` (14 URLs) + `robots.txt` with Sitemap link
- All content is in the raw HTML — no client-only loading

## Build

```bash
npm install
npm run build   # static output in ./out/
```

## Publish to GitHub Pages

1. Create a GitHub repo (e.g. `nopeeproject/nopeeproject.web.id` or any
   repo name) and push this project to `main`.
2. Repo → Settings → Pages → Source: **GitHub Actions** (use the
   standard Next.js static-export workflow, or deploy the `out/` folder),
   or Source: **Deploy from a branch** with the built `out/` contents.
   Simplest reliable route: GitHub Actions workflow that runs
   `npm ci && npm run build` and uploads `./out` as the Pages artifact.
3. `public/CNAME` already contains `nopeeproject.web.id`, so Pages will
   serve the custom domain. Point the domain at GitHub Pages from your
   DNS registrar (IDwebhost): add the A records GitHub Pages documents
   for apex domains and/or a CNAME for `www` — use the current values
   from GitHub's Pages docs, do not guess them.
4. Wait for the Pages deployment, then check
   https://nopeeproject.web.id/ and https://nopeeproject.web.id/sitemap.xml

## Placeholders to confirm

- **WhatsApp number 6287887978989 is a placeholder only** — it is the
  number already public on nopee.id. Confirm/change it in
  `lib/site.js` (`WA_NUMBER`) before publishing.
- **Logo is a temporary placeholder**: `public/logo.webp` (NP monogram,
  teal + navy). The user did not like it; it will be replaced later.
  Replace that one file and the header/footer/favicon update with it.
- **No email/phone** is listed anywhere — none was given. Do not invent one.
- No fake clients, testimonials, or years-in-business claims anywhere.
