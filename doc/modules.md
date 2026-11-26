# Reusable Component Modules (Prototype Architecture)

All components live under `src/components/` and use Tailwind CSS + `shadcn/ui` primitives.

## 1. Universal Layout Modules (Shared Across All Pages)
- `src/components/layout/Header.tsx`
  - Sticky top bar with top utility strip (Phone, Email, WhatsApp) + main nav (`Ana Sayfa`, `Urunler`, `Prosesler`, `Teknoloji`, `Videolar`, `Iletisim`), `TR/EN` badge, and `Teklif Al` button.
  - Responsive mobile drawer via `shadcn` `Sheet`.
- `src/components/layout/Footer.tsx`
  - 4-column responsive grid: Brand & Summary, Quick Links (Urunler & Prosesler), Contact Details (Ikitelli OSB, Istanbul + Phones + Email), and Direct WhatsApp CTA.
- `src/components/layout/FloatingWhatsApp.tsx`
  - Subtle bottom-right floating WhatsApp action button for instant B2B inquiries.

## 2. Reusable UI & Feature Modules
- `src/components/home/HeroSection.tsx` - Full-width industrial hero with dual CTAs and trust metrics.
- `src/components/products/ProductCard.tsx` - Reusable card for Homepage & `/urunler` (image, category badge, title, 2-line summary, `Detaylar` + `Teklif Al`).
- `src/components/products/SpecsTable.tsx` - Clean key-value technical specification table for `/urunler/[slug]`.
- `src/components/processes/ProcessCard.tsx` - Sector-tagged process card linking to related machines.
- `src/components/videos/VideoCard.tsx` - Thumbnail + play trigger opening a `shadcn` `Dialog` video preview.
- `src/components/forms/RfqForm.tsx` - Validated quote & rental inquiry form with pre-filled product support and success state.
- `src/components/common/SectionHeader.tsx` - Consistent eyebrow, title, and subtitle block across all sections.
