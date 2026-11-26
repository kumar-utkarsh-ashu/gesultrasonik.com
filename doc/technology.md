# Technology Specification

## 1. Interactive Prototype Stack (Phase 2 - Local & Preview)
Used to deliver the concrete visual preliminary mockup and interactive user flows:
- **Framework:** Next.js (App Router, TypeScript)
- **Styling:** Tailwind CSS (responsive mobile-first breakpoints: `sm`, `md`, `lg`, `xl`; no artificial mobile/desktop tabs)
- **UI Primitives:** `shadcn/ui` (Button, Card, Badge, Input, Textarea, Select, Sheet for mobile drawer, NavigationMenu, Dialog for video/quote modal, Tabs for spec/application details, Accordion for FAQs)
- **Icons:** `lucide-react` (clean industrial icons for UI only; none inside markdown docs)
- **Data Source (Prototype):** Typed local data modules (`src/data/products.ts`, `src/data/processes.ts`, `src/data/technologies.ts`) structured to mirror WordPress Custom Post Types.
- **Security (Prototype):**
  - Security headers in `next.config.*` (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`).
  - Client-side + API route input validation/sanitization on the RFQ contact form (preventing XSS/empty spam).
  - External links (`wa.me`, `tel:`, `mailto:`) using `rel="noopener noreferrer"`.

## 2. Recommended Production Stack (Phase 3 - Live Website)
- **Platform:** **WordPress** (Self-hosted on Linux VPS / Managed WordPress)
- **Why WordPress over GoDaddy Website Builder:**
  - GoDaddy Website Builder is a closed SaaS tool with rigid templates, no custom database/CPT support, no real technical spec filtering, and poor scalability.
  - WordPress gives GES Ultrasonik full ownership of code, database, SEO URLs, custom post types (Products, Processes, Technologies, Videos), multi-language support (TR/EN), and easy non-technical content editing.
- **WordPress Architecture:**
  - **Core:** WordPress 6.x on PHP 8.2+ & MySQL 8 / MariaDB
  - **Custom Post Types (ACF / CPT UI):** `products`, `processes`, `technologies`, `videos`, `rfq_leads`
  - **Multi-language:** Polylang or WPML (Turkish default + English)
  - **SEO & Redirects:** RankMath / Yoast SEO + 301 Redirects from legacy GoDaddy URLs
  - **Performance & Security:** WebP media compression, WP Rocket / LiteSpeed Cache, Cloudflare CDN/WAF, Wordfence/iThemes Security, automated daily off-site backups.
