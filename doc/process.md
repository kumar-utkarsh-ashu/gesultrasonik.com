# Execution Process (I-M-E-T) & Tester Checklist

## I-M-E-T Workflow
1. **Input:** Reverse-engineered live site (`https://gesultrasonik.com/`), client email requirements, brand palette (`#df2026` red, `#111827` industrial dark, `#ffffff`/`#f8fafc` clean light), and product categories.
2. **Mission:** Plan and verify every screen, link, CTA, and component before writing code; then build a clean, responsive Next.js + Tailwind + shadcn/ui prototype.
3. **Execute:** Work 1 task at a time -> test -> fix any error -> re-test -> move to next task.
4. **Testing:** Run the checklist below after building the prototype.

## Tester Execution Checklist (Phase 2 Verification)

### A. Build & Environment
- [ ] `npm install` completes cleanly without peer-dependency errors.
- [ ] `npm run dev` starts on `http://localhost:3000` with zero console/hydration errors.
- [ ] `npm run build` passes cleanly with zero TypeScript or ESLint errors (ready for Vercel/Netlify).

### B. Universal Header & Footer
- [ ] Header is identical across ALL routes (`/`, `/urunler`, `/urunler/[slug]`, `/prosesler`, `/teknoloji`, `/videolar`, `/iletisim`).
- [ ] Header contains Logo, clean navigation (`Ana Sayfa`, `Urunler`, `Prosesler`, `Teknoloji`, `Videolar`, `Iletisim`), Language indicator (`TR / EN`), and primary CTA (`Teklif Al`).
- [ ] Mobile header collapses cleanly into a `shadcn` Sheet drawer below `lg` breakpoint.
- [ ] Footer is identical across ALL routes with company info, Istanbul Ikitelli OSB address, phones (`+90 850 303 22 77`, `+90 212 438 45 90`), WhatsApp (`+90 532 782 79 35`), email (`gesultrasonik@gesultrasonik.com`), and quick links.

### C. Responsiveness (No Desktop/Mobile Tabs)
- [ ] No "Desktop View / Mobile View" toggle tabs exist anywhere in the UI.
- [ ] Layout adapts smoothly at `375px` (mobile), `768px` (tablet), and `1280px+` (desktop) with zero horizontal overflow.

### D. Navigation, CTAs & Forms
- [ ] Every nav link and card button resolves to a valid page (zero 404s).
- [ ] Product category filter works interactively on `/urunler`.
- [ ] Product detail page displays specs table, applications, video preview trigger, and pre-filled WhatsApp / RFQ CTA.
- [ ] RFQ / Contact form validates required fields and shows a clear confirmation state on submit.
- [ ] Turkish characters (`I, S, G, U, O, C` / `i, s, g, u, o, c`) render cleanly with no broken glyphs.
