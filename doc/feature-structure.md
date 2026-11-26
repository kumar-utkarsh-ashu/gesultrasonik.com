# Feature Structure & Comprehensive UI/UX Plan (Phase 1)

## 1. Design System & Visual Direction
- **Brand Colors:**
  - Primary Brand Red: `#DF2026` (CTAs, active accents, industrial badges)
  - Industrial Dark Slate: `#0F172A` / `#1E293B` (Hero backdrop, footer, technical contrast)
  - Surface Light: `#FFFFFF` & `#F8FAFC` (Clean product cards, spec tables)
  - WhatsApp Action Green: `#16A34A` (Dedicated WhatsApp quick-contact buttons)
- **Typography:** Clean geometric sans-serif (`Inter` / `Plus Jakarta Sans` with full Turkish Latin-Extended support) replacing the dated Archivo Black + Lato mix.
- **Layout Rule:** Single responsive codebase. Universal Header and Universal Footer on every page.

---

## 2. Navigation Architecture (Fixing Current Bloated Menu)
Current site has 30+ scattered links in the top bar. New unified top navigation:
1. `Ana Sayfa` (`/`)
2. `Urunler` (`/urunler` - dropdown/mega-menu grouped into 5 clear sectors + `Cihaz Kiralama`)
3. `Prosesler` (`/prosesler` - 11 industrial processes grouped by sector)
4. `Teknoloji` (`/teknoloji` - Cavitation, Spray Dryer, Supercritical Extraction)
5. `Videolar` (`/videolar` - Machine working demos & factory clips)
6. `Iletisim` (`/iletisim` - Contact, Map, Office hours, Support)
7. **Primary Header CTA:** `Teklif Al` (scrolls to/opens RFQ or routes to `/iletisim?type=quote`) + `TR | EN` switcher.

---

## 3. Screen-by-Screen UI/UX Plan (All User Types)

### Screen 1: Homepage (`/`) - Primary User: Public B2B Visitor
- **Section 1 - Hero Banner:**
  - Fixes typo (`KAVITASTON` -> `KAVITASYON`).
  - Headline: *"Endustriyel Ultrasonik Teknolojide Guvenilir Cozum Ortaginiz"* (Industrial Ultrasonic Technology).
  - Subheadline: Ultrasonic liquid processing, food cutting, washing, welding, and extraction systems engineered in Istanbul.
  - CTAs: `Urunleri Incele` (Primary Red -> `/urunler`) | `Hemen Teklif Al` (Outline -> `/iletisim`) | `WhatsApp Destek` (Green -> `wa.me/905327827935`).
- **Section 2 - Core Value & Stats Strip:**
  - 4 concise trust metrics (e.g., 12+ Machine Lines, 11+ Industrial Processes, Custom Engineering, Turkey & Europe Service).
- **Section 3 - Product Categories Grid (`/urunler` preview):**
  - 6 clean cards with high-contrast imagery, 1-line summary, and `Detaylari Gor ->` link:
    1. Ultrasonik Yikama & Temizleme
    2. Ultrasonik Kesim & Gida Makineleri
    3. Ultrasonik Bant Kaynak & Dikis
    4. Endustriyel Sivi Isleme & Sonikator
    5. Ultrasonik Spray Dryer & Eleme
    6. Ultrasonik Cihaz Kiralama
- **Section 4 - Industrial Processes & Sectors (`/prosesler` preview):**
  - Interactive sector filter/cards (Bitki Ekstraksiyonu, Biyogaz Artisi, Atik Su Aritma, Maden Zenginlestirme, Sut Homojenizasyon, Petrol-Su Ayristirma).
- **Section 5 - Video & Working Principle Showcase:**
  - Featured machine demo video cards (modal/inline preview) addressing the client's request to show how machines operate.
- **Section 6 - Authorized Brands & Service Coverage:**
  - Clean partner/brand strip and Istanbul Ikitelli OSB service hub highlight.
- **Section 7 - Quick RFQ Banner:**
  - Direct lead capture strip before the Universal Footer.

### Screen 2: Products Catalog (`/urunler`) - User: B2B Buyer / Procurement
- **Elements:** Category filter pills (`Tumu`, `Yikama`, `Kesim & Kaynak`, `Sivi Isleme`, `Eleme & Spray`, `Kiralama`), search input, responsive 3-column product card grid.
- **CTAs:** `Teknik Detaylar` (`/urunler/[slug]`) and `WhatsApp'tan Sor`.
- **Layout Gap Solved:** Replaces dead dropdown lists with a browsable, filterable catalog.

### Screen 3: Product Detail Page (`/urunler/[slug]`) - User: Plant Engineer / Buyer
- **Elements:** Breadcrumb, Product gallery, Key highlights, Tabbed/structured **Teknik Ozellikler** (Technical Specs table: Power, Frequency, Capacity, Material), **Kullanim Alanlari** (Applications), **Calisma Videosu** (Video embed), and **PDF Katalog Indir** button.
- **CTAs:** `Bu Urun Icin Teklif Al` (pre-selects product in RFQ form) + `WhatsApp ile Bilgi Al`.
- **Layout Gap Solved:** Current site lacks structured spec tables and clear application breakdowns.

### Screen 4: Processes & Applications (`/prosesler` & `/prosesler/[slug]`) - User: R&D / Process Engineer
- **Elements:** Process cards organized by industry (Food, Chemical, Environment/Biogas, Pharma/Cosmetic), showing Problem -> Ultrasonic Solution -> Recommended Machines.
- **CTAs:** `Ilgili Makineleri Gor` and `Proses Danismanligi Al`.

### Screen 5: Technology (`/teknoloji`) - User: Technical Decision Maker
- **Elements:** Visual explainers for `Ultrasonik Kavitasyon`, `Hidrodinamik Kavitasyon`, `Ultrasonik Spray Dryer`, and `Super Kritik Ekstraksiyon`.
- **CTAs:** `Teknoloji Hakkinda Bilgi Al` -> `/iletisim`.

### Screen 6: Video Gallery (`/videolar`) - User: Buyer Evaluating Machine Performance
- **Elements:** Filterable video cards (Food Cutting, Band Welding, Ultrasonic Washing, Cavitation) with modal player.
- **CTAs:** `Ilgili Urunu Incele` on each video card.

### Screen 7: Contact, Rental & RFQ (`/iletisim`) - User: All Visitors / Returning Leads
- **Elements:** Inquiry Type selector (`Teklif Talebi`, `Cihaz Kiralama`, `Teknik Destek`), Company, Name, Phone, Email, Machine/Process dropdown, Message, plus direct Istanbul Ikitelli OSB address, working hours, map placeholder, and click-to-call/WhatsApp cards.
- **CTAs:** `Talebi Gonder` (shows instant confirmation state).

### Screen 8 (Production WordPress Only): Admin Dashboard (`/wp-admin`)
- **Users:** Content Admin & Super Admin.
- **Flows:** Manage Products, Processes, Videos, Specs, TR/EN translations, and export RFQ leads. (Documented in `./technology.md` and `./database.md`; excluded from public frontend prototype).
