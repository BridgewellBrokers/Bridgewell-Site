# bridgewellbrokers.com

The Bridgewell Brokers website: fast, plain pages built with [Astro](https://astro.build), hosted on Cloudflare Pages.

## How it's organized

| What | Where |
|---|---|
| Phone, address, broker bios, industry list | `src/data/site.js` |
| Industry guides (one Markdown file each) | `src/content/guides/` |
| Weekly Deal Notes | `src/content/notes/` |
| Pages (home, sell, buy, valuation, about, contact) | `src/pages/` |
| Look and feel | `src/styles/global.css` |
| Contact form handler and spam filtering | `functions/api/contact.js` |
| Old WordPress address redirects | `public/_redirects` |

New content starts with `draft: true`. Drafts show a "DRAFT" banner, are hidden from search engines and left out of the sitemap. Flip to `draft: false` when approved.

## Cloudflare Pages settings

- Build command: `npm run build`
- Output directory: `dist`
- Variables and secrets: `RESEND_API_KEY`, `LEAD_TO`, `LEAD_FROM`, `TURNSTILE_SECRET`, and `PUBLIC_TURNSTILE_SITE_KEY` (see `functions/api/contact.js`)

## Launch checklist

1. Fill in phone and street address in `src/data/site.js`.
2. Replace the three bracketed review placeholders on the home page with the full reviews.
3. Set up the form settings above and send a test lead.
4. Point bridgewellbrokers.com at Cloudflare Pages. Change only the website records; leave email (MX and related) records untouched.
5. Submit `https://bridgewellbrokers.com/sitemap-index.xml` in Google Search Console.
6. Check the old addresses redirect: `/sell-your-business`, `/about-us-team`, `/contact`.
