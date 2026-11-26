# Data & Database Structure

## 1. Prototype Data Model (TypeScript Interfaces in `src/types/`)

### Product (`Product`)
- `id`: string
- `slug`: string (matches legacy URL where possible, e.g., `ultrasonik-kesim`)
- `title`: string
- `category`: `'cleaning' | 'welding-cutting' | 'liquid-processing' | 'sieving-spray' | 'rental'`
- `shortDescription`: string
- `fullDescription`: string
- `image`: string (relative path or verified asset URL)
- `videoUrl`: string (optional YouTube/Vimeo embed URL)
- `specs`: Array of `{ label: string; value: string }` (e.g., Frequency: `20 kHz / 35 kHz`, Power: `2000W`)
- `applications`: Array of string
- `advantages`: Array of string
- `brochurePdf`: string (optional)
- `featured`: boolean

### Process (`ProcessItem`)
- `id`: string
- `slug`: string (e.g., `ultrasonik-biyogaz-artisi`)
- `title`: string
- `sector`: string (Food, Pharma, Environment, Energy, Mining, Textile)
- `summary`: string
- `problemSolved`: string
- `relatedProductSlugs`: Array of string
- `image`: string

### Technology (`TechnologyItem`)
- `id`: string
- `slug`: string
- `title`: string
- `summary`: string
- `workingPrinciple`: Array of string (step-by-step)
- `image`: string

### RFQ Lead (`RfqSubmission`)
- `id`: string
- `fullName`: string
- `companyName`: string
- `email`: string
- `phone`: string
- `sector`: string
- `interestedProductOrProcess`: string
- `inquiryType`: `'quote' | 'rental' | 'technical-support'`
- `message`: string
- `submittedAt`: string (ISO timestamp)

## 2. Production WordPress Database Mapping
- `wp_posts` (`post_type`: `ges_product`, `ges_process`, `ges_technology`, `ges_video`)
- `wp_postmeta` (ACF fields: technical specs repeater, PDF attachment ID, video URL, WhatsApp prefill text)
- `wp_terms` / `wp_term_taxonomy` (`product_category`, `industry_sector`)
- `wp_ges_rfq_leads` (custom table or Contact Form 7 / WPForms Flamingo table storing quote & rental inquiries)
