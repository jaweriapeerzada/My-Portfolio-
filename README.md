# Jaweria Peerzada — Portfolio (Next.js)

Next.js 16 (App Router) + TypeScript. Design/CSS bilkul original jaisa hai.

## Chalane ka tareeqa
```bash
npm install
cp .env.example .env.local   # NEXT_PUBLIC_SITE_URL mein apni asli domain likhein
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```
Vercel par deploy karte waqt `NEXT_PUBLIC_SITE_URL` Environment Variable mein set karein.

## Deploying to Vercel
`vercel.json` already sets the framework, install/build commands and security headers;
`package.json` pins Node 22.x. In the Vercel dashboard:

1. **Add New → Project** → import this GitHub repo.
2. Framework Preset: **Next.js** (auto-detected). Root Directory: `./`. Leave build/output settings on default.
3. **Environment Variables** (Production + Preview):
   - `NEXT_PUBLIC_SITE_URL` = `https://your-domain.com` (no trailing slash)
   - `NEXT_PUBLIC_WEB3FORMS_KEY` = your Web3Forms access key
4. **Deploy**. Every push to `main` redeploys; other branches get preview URLs.
5. **Settings → Domains** → add your domain and set the DNS records Vercel shows.
   Then make sure `NEXT_PUBLIC_SITE_URL` matches it and **Redeploy** (`NEXT_PUBLIC_*` values are baked in at build time).

CLI alternative: `npm i -g vercel`, then `vercel` (preview) / `vercel --prod`.

## Structure
- `app/layout.tsx` — metadata, Open Graph, Twitter, robots, fonts
- `app/page.tsx` — page ke sections
- `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg` — SEO files
- `components/` — har section ek component (Work, Header, ChatBot, ReviewGrid, Glitter client hain)
- `data/projects.ts` — 21 projects (card + case-study data ek jagah)
- `lib/site.ts` — site URL, links, WhatsApp number, nav links
- `public/profile-branding.png` — profile image (OG image bhi yehi hai)
