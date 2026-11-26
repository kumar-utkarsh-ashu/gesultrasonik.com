# GES Ultrasonik Makine A.Ş. — Website Redesign & Preliminary Mockup Plan

## Version History
- **Version 1.0 (2026-11-26):** Initial I-M-E-T plan, live-site reverse engineering of `https://gesultrasonik.com/`, BA/SOW/FRD/ERD/Dependencies analysis, platform & tech stack evaluation, timeline estimation, and client email response draft.
- **Version 1.1 (2026-11-26):** Phase 1 Planning (No code yet). Added comprehensive UI/UX plan, screen/CTA/nav/layout-gap definitions, tester execution checklist, and created structured documentation in `doc/` (`readme.md`, `index.md`, `technology.md`, `database.md`, `deployment.md`, `process.md`, `feature-structure.md`, `modules.md`). Updated production CMS recommendation to WordPress (for full client control and expansion beyond GoDaddy Website Builder), while keeping Next.js + Tailwind + shadcn/ui for the interactive Phase 2 responsive prototype.
- **Version 1.2 (2026-11-26):** Moved workspace to `~/Documents/github/gesultrasonik.com` and started Phase 2 Task 1: Scaffolding Next.js (App Router, TypeScript, Tailwind CSS) and `shadcn/ui` base dependencies.
- **Version 1.3 (2026-11-26):** Phase 2 Task 2: Downloaded official GES Ultrasonik logo and product images into `public/images/`, configured security headers in `next.config.ts`, created `shadcn/ui` primitives (`Button`, `Card`, `Badge`, `Input`, `Textarea`, `Dialog`, `Tabs`, `Sheet`), typed data modules (`products`, `processes`, `technologies`, `videos`), and universal `Header` and `Footer` components.
- **Version 1.4 (2026-11-26):** Phase 2 Task 2b: Wired universal `Header`, `Footer`, and `FloatingWhatsApp` into `src/app/layout.tsx`, plus reusable `SectionHeader`, `ProductCard`, `VideoCard`, and `RfqForm` components.
- **Version 1.5 (2026-11-26):** Phase 2 Task 3 & 4: Implemented Homepage (`/`), Products Catalog (`/urunler`), Product Detail (`/urunler/[slug]`), Processes (`/prosesler`), Technology (`/teknoloji`), Video Gallery (`/videolar`), and Contact/RFQ (`/iletisim`).
- **Version 1.6 (2026-11-26):** Phase 2 Task 5: Running `npm run build` verification for production readiness (Netlify/Vercel) and localhost startup check.
- **Version 1.7 (2026-11-26):** Bugfix: Restored `turbopack.rules` (`@tailwindcss/turbopack`) in `next.config.ts` so Tailwind CSS v4 compiles cleanly without unstyled HTML or `@theme` warnings.
- **Version 1.8 (2026-11-26):** Design Overhaul (per `frontend-design` skill and annotated feedback): Replaced AI-style dark navy hero and pill badges with GES Ultrasonik's crisp white/crimson (`#DF2026`)/charcoal (`#1A1A1A`) industrial palette, converted Hero into a full-width machine banner, removed `TR | EN` switcher, and added full crawled dropdown menus (`Urunler`, `Prosesler`, `Teknoloji`, `Daha Fazlasi`) matching the original site.
- **Version 1.9 (2026-11-26):** Aligned `ProductCard.tsx` and `Footer.tsx` to neutral charcoal (`#1A1A1A`) industrial styling and verified production build.
- **Version 2.0 (2026-11-26):** Homepage-only client preview release (`gesultrasonikcom.vercel.app`). Kept all secondary page files intact on disk, added `redirects()` in `next.config.ts` to hide secondary routes, and updated all navigation, dropdowns, and CTAs to anchor smoothly to homepage sections (`#urunler`, `#prosesler`, `#videolar`, `#teklif`).
- **Version 2.1 (2026-11-26):** Added `.gitignore` to exclude `node_modules/`, `.next/`, `out/`, `.env*`, and `.DS_Store` from Git tracking.
- **Version 2.2 (2026-11-26):** Added `vercel.json` (`"framework": "nextjs"`) to ensure Vercel always detects Next.js and avoids `404 NOT_FOUND` when a repo is connected before the first code push.

---

## I — Input
- **Client:** Seçkin GÜNDÜZ, GES ULTRASONİK MAKİNE SAN VE TİC A.Ş. (`gesultrasonik@gesultrasonik.com`, `https://gesultrasonik.com/`)
- **Intermediary / BDE:** Joshua, Mobrilz Private Limited (`joshua@mobrilz.com`)
- **Client Request:**
  - Client rejected generic text-only AI-style audits ("Yoksa zaten bu değerlendirmeyi yapay zekaya sorsak o da yapıyor").
  - Client explicitly requested a **concrete visual preliminary homepage mockup/example** ("somut örnek bir ön çalışma") showing how the redesigned website would look and feel compared to the current site, using GES Ultrasonik's branding and product images.
- **Reverse-Engineered Live Site Findings (`https://gesultrasonik.com/`):**
  - **Actual Stack:** Built on **GoDaddy Website Builder 8.0.0000** (`Starfield Technologies`, `Server: DPS/2.0.0+sha-d094b0a`, assets on `img1.wsimg.com`). **Not PHP** (contradicting the initial cold-outreach assumption).
  - **Branding:** Red (`#df2026`), White/Off-white (`#FFFFFF`, `#f9f9f9`), WhatsApp Green (`#20b038`, `#60d66a`); 3D logo (`GES ULTRASONİK LOGO 3D.png`); Fonts: `Archivo Black` + `Lato`.
  - **Navigation & Content:**
    - `Ana Sayfa` (`/`)
    - `ÜRÜNLER` (12 pages: Laboratuvar Tip Sonikatör, Ultrasonik Nebülizatör, Ultrasonik Cihaz Kiralama, Endüstriyel Sıvı İşleme, Ultrasonik Bant Kaynak, Ultrasonik Kesim, Ultrasonik Yıkama, Ultrasonik Dikiş, Ultrasonik Perçinleme, Ultrasonik Mikronize Elek, Ultrasonik Rotary Horn, US Oto Enjektör Temizliği)
    - `PROSESLER` (11 pages: Bitki Ekstrakt, Mürekkep Dispersiyon, Sıvı Gübre İşleme, Biyogaz Artışı, Atık Su Arıtma Tesisleri, Propolis Özütü, Kireç Önleme, Bakteri Besleme Reaktörü, Maden Zenginleştirme, Süt Homojenize, Petrol ve Su Ayrıştırma)
    - `TEKNOLOJİ` (5 pages: Atık Su Arıtma, Spray Dryer, Hidrodinamik Kavitasyon, Süper Kritik Ekstraksiyon, Ultrasonik Kavitasyon)
    - Top-level extra links: `ENDÜSTRİYEL MAKİNELER`, `Hat Üzeri Parçalayıcılar`, `Ultrasonik Termo Fiksaj`, `GIDA MAKİNELERİ`, `İLETİŞİM`
  - **Issues Observed:**
    - Hero H1 typo (`ULTRASONİK KAVİTASTON İLE SIVI İŞLEME'DE AVRUPA'DA 1.`).
    - Only 8 images on homepage, including AI-named image (`ChatGPT Görseli 29 Eyl 2026...`), no embedded videos on homepage.
    - Inconsistent menu casing & bloated top-level navigation.
    - No English/multi-language switcher despite claiming "European #1" ("AVRUPA'DA 1.").
    - No structured technical spec sheets, downloadable PDFs, or RFQ (Request for Quote) workflow—everything funnels to raw WhatsApp/phone links.

---

## M — Mission
1. Deliver a complete, practical **Business Analysis (BA)** covering:
   - User types & first-person user flows + arrow-based user stories.
   - Assumptions, success criteria, and structured **Final Dependencies** table.
   - Platform & Technology Stack recommendation (evaluating Next.js/React + Node vs. Laravel 13 + Livewire vs. Flutter).
   - Realistic development timeline (days) for the proposed team (1 FE+BE dev, 1 App dev, 1 PT Tester, 1 PT PM).
   - Gaps/Clarifications list and a **Ready-to-Send Client Email Reply** (without pitching a meeting).
2. Prepare for **Task 2 (Next Phase, upon approval):** Build a high-impact, interactive **Visual Preliminary Homepage Mockup** (using GES Ultrasonik's `#df2026` brand red, dark industrial slate, `GES ULTRASONİK LOGO 3D.png`, and real product categories/images) so the client can see the exact before/after difference.

---

## E — Execute
- **Task 1 (Current):** Reverse-engineer `https://gesultrasonik.com/`, document `readme.md` v1.0, and produce the complete BA + Tech + Timeline + Client Reply.
- **Task 2 (Pending Confirmation):** Build the static/interactive visual homepage mockup (HTML/Next.js/React preview) using GES Ultrasonik's actual branding and product imagery.
- **Task 3 (Post-Client Approval):** Full SOW, CMS + Frontend migration off GoDaddy Website Builder, Product/Process catalog, Video Gallery, RFQ system, and Multi-language (TR/EN) launch.

---

## T — Testing / Verification
- **Task 1 Verification:** Confirm all URLs, product categories, colors, and platform headers match live `https://gesultrasonik.com/` output (no guessed PHP claims).
- **Task 2 Verification (when built):** Responsive check (Desktop/Tablet/Mobile), Turkish character rendering (`İ, Ş, Ğ, Ü, Ö, Ç`), image loading, and visual contrast check.

---

## System & Information Architecture Map (Graphify-Style)
```
[Public Visitor / B2B Buyer]
   ├──> Homepage (Hero + Core Sectors + Featured Machines + Video Showcase + Trust/Brands + Quick RFQ)
   ├──> Ürünler (12 Machine Categories -> Filter/Search -> Product Detail + Specs + Video + RFQ)
   ├──> Prosesler (11 Industrial Processes -> Application Case + Related Machines + RFQ)
   ├──> Teknoloji (5 Core Technologies -> R&D / Cavitation / Spray Dryer Explainers)
   ├──> Video & Uygulama Galerisi (Machine Working Demos)
   └──> İletişim & Teklif Al (RFQ Form + WhatsApp + Istanbul İkitelli OSB Map)

[Marketing / Content Admin]
   └──> Web Admin Panel (CMS: Products, Categories, Specs/PDFs, Videos, Process Pages, TR/EN Translations, RFQ Leads)

[Super Admin / Tech Ops]
   └──> System Config, User Roles, SEO/Redirects (preserving GoDaddy URLs), Analytics, Backups
```
