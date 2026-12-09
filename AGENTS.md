# AI Agent Instructions

## Next.js version
This project uses **Next.js 16.5 on Node 26 LTS**. Read `node_modules/next/dist/docs/` before writing Next.js-specific code.

## Constraints
- White theme, CSS Modules + `app/globals.css` tokens. No Tailwind.
- All content in `data/profile.json`; `SITE_URL` from `lib/siteConfig.js`.
- Per-page titles/descriptions in `lib/seo.js` (via `withSeo`).
- Deploy target: Cloudflare Workers via OpenNext (`npm run deploy`). Pages are fully prerendered.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
