# siddharthgshah.com

Siddharth Shah's site: ML, LLMs and data engineering, applied to finance.
Live at https://www.siddharthgshah.com

This is the first edition of the rebuild: a single page with the CV, a short profile,
the fiscal-federalism research note and one essay. The full site follows.

## Run locally

Needs Node 26, the version set under `engines` in `package.json`. Vercel builds with the same version.

```
npm install
npm run dev
```

The development server runs on http://localhost:3100.

## Check before publishing

```
npm run lint
npm run typecheck
npm run build
```

## Where things live

- `lib/` holds all copy. Components never contain text of their own.
- `public/cv.pdf` is the CV. It is served with `X-Robots-Tag: noindex` because it carries a phone number.
- Redirects from the old site and security headers are in `next.config.mjs`.

Designed and built by Siddharth Shah.
