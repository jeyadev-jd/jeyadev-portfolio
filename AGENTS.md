# AI Agent Instructions

## Next.js version
This project uses **Next.js 16.5 on Node 26 LTS**. Read `node_modules/next/dist/docs/` before writing Next.js-specific code.

## Constraints
- White theme, CSS Modules + `app/globals.css` tokens. No Tailwind.
- All content in `data/profile.json`; `SITE_URL` from `lib/siteConfig.js`.
- Per-page titles/descriptions in `lib/seo.js` (via `withSeo`).
- Deploy target: Cloudflare Workers via OpenNext (`npm run deploy`). Pages are fully prerendered.
