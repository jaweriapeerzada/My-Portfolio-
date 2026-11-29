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

## Structure
- `app/layout.tsx` — metadata, Open Graph, Twitter, robots, fonts
- `app/page.tsx` — page ke sections
- `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg` — SEO files
- `components/` — har section ek component (Work, Header, ChatBot, ReviewGrid, Glitter client hain)
- `data/projects.ts` — 21 projects (card + case-study data ek jagah)
- `lib/site.ts` — site URL, links, WhatsApp number, nav links
- `public/profile-branding.png` — profile image (OG image bhi yehi hai)
