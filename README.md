# Jadli Foods

Next.js App Router, React, TypeScript and Tailwind CSS corporate website. No database or admin dashboard.

## Run locally

Requires Node.js 20.9+ (Node 22 LTS recommended) and npm.

```powershell
git clone https://github.com/Akshatsingla4308/JF_Foods.git
cd JF_Foods
npm ci
if (-not (Test-Path .env.local)) { Copy-Item .env.example .env.local }
npm run dev
```

Open http://localhost:3000. `run-local.cmd` installs missing dependencies and starts the development server. Do not overwrite an existing `.env.local`.

```text
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

## Finding products

Open quick search with Ctrl+K or Cmd+K. The homepage illustrations link to each featured fruit. Select two or three products in the catalogue to compare their published specifications, then request one quote for all selected products. Arrow keys navigate the gallery and document viewer.

## Content and design

- The new tree mark and serif wordmark are proposed branding. The footer retains the original logo. The botanical plates in `public/orchard` are generated illustrations. Product and facility photographs come from the original site.

- Homepage, about, searchable products, five categories, product details, Mansa, frozen/IQF, manufacturing, certifications, catalogues, news and archive, gallery, contact and privacy information.
- Source content: `src/lib/content.ts`, `product-details.ts`, `news-archive.ts`. Every product retains its original source URL. `content-inventory.json` maps old URLs to new routes and records content issues requiring confirmation.
- Original company images are included under `public/original`; `src/lib/asset-map.json` records their origin paths. Next Image handles responsive sizing and optimisation. Source images retain their original resolution. The large catalogue PDFs remain linked to the original website.
- `next.config.ts` contains permanent legacy PHP redirects and security headers. Metadata, Open Graph images, sitemap and robots are included. Set `NEXT_PUBLIC_SITE_URL` to the final canonical origin before deployment.

## Email configuration

Set `RESEND_API_KEY`, `ENQUIRY_FROM` (a verified sender) and `ENQUIRY_TO` in `.env.local` or the hosting secret store. Restart after changes. No secrets use `NEXT_PUBLIC_`.

The server validates all fields, caps request bodies, checks request origin, applies a honeypot/minimum-fill-time check, rate limits attempts and uses idempotency keys. An unconfigured service returns 503 and never reports success. The test suite mocks delivery; a successful mock is not a live inbox test. Configure credentials and perform an approved end-to-end email test before launch. For multiple server instances, add an edge rate limiter; the built-in limit is per process. Enable `TRUST_PROXY` only when the host overwrites the forwarded IP header.

## Client review before launch

- Confirm current certificate validity/scope and ambiguous technical fields listed in the inventory. Certificate scans are historical source documents, not independent verification of current accreditation.
- Review the privacy wording against the client's actual hosting, email retention and business practices.
- Supply higher-resolution imagery where desired; migrated imagery is authentic but some source assets are small. Catalogues are approximately 121 MB and 274 MB; smaller client-approved PDFs would improve downloads.

## Verification

Run the checks above after editing product data. The test suite regenerates `content-inventory.json` and checks product records, redirect destinations, asset references and enquiry handling. Chrome checks in the development workspace used the compiled pages and local images directly because localhost connections timed out. Verify image optimisation, server redirects and live email on a staging server before release.
