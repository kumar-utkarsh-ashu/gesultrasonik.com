# Build & Deployment Guide

## 1. Local Prototype Setup (Next.js)
1. Navigate to the project root directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run development server:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in any browser.

## 2. Production Build Verification
Before deploying to Netlify or Vercel, verify zero TypeScript/build errors:
```bash
npm run build
```

## 3. Automatic Deployment (Vercel / Netlify)
- **Vercel:** Connect Git repository -> Framework Preset: `Next.js` -> Build Command: `npm run build` -> Output Directory: `.next`. Auto-deploys on push.
- **Netlify:** Connect Git repository -> Build Command: `npm run build` -> Publish Directory: `.next` (with `@netlify/plugin-nextjs`).

## 4. Production WordPress Cutover Plan (Post-Approval)
1. Provision WordPress on staging subdomain (e.g., `staging.gesultrasonik.com`).
2. Import all Products, Processes, Technologies, Videos, and 301 redirect rules matching existing GoDaddy URLs (`/ultrasonik-kesim`, `/ultrasonik-bant-kaynak`, `/ultrasonik-yikama`, etc.).
3. Run full QA (forms, WhatsApp links, mobile layout, SSL, PageSpeed).
4. Update GoDaddy DNS A/CNAME records to point `gesultrasonik.com` to the new WordPress host (zero-downtime cutover).
