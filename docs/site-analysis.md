# marami.biz — Current Website Analysis

_Audit date: 13 Dec 2026 · Audited: every page linked from the site, on desktop and mobile (375px)_

---

## 1. Summary

marami.biz is a **static HTML site built on a ~2015 Bootstrap/jQuery template**, hosted on GoDaddy cPanel shared hosting. It sells **Realex-ERP**, a real estate ERP for open-plot sales companies, but the site:

- **Undersells the company.** It has 30+ years of history, 500+ customers, a claimed 80% segment share, ~50 white-label client apps on Google Play and 2026 awards, but none of this is shown as proof on the homepage.
- **Leaks leads.** Both forms only open WhatsApp (two popups, and the second is usually blocked). No email, database or CRM record is kept, which is awkward for a CRM vendor.
- **Has weak SEO foundations.** HTTP and `www` aren't redirected, robots.txt is missing, the homepage has no H1, no image has alt text, the JSON-LD is broken, and all 14 product modules sit on one URL.
- **Is heavy and dated.** The Blog page weighs **~12.5 MB** and the Clients page makes **188 requests**. On mobile the header fills the whole first screen and the hero text is hidden.

**Verdict:** a full rebuild is justified. The content (modules, clients, awards) is valuable and should be migrated. The template, structure and forms should be replaced.

---

## 2. Company & Product Facts (from the site)

| Item | Value |
|---|---|
| Company | Marami Infotech Limited |
| Founded | 2000 (formerly Exnora Infosys, est. 1992) |
| HQ | # 1-8-308/1/2, Patigadda Colony Road, Police Lines, Secunderabad – 500 003, Telangana |
| Managing Director | Tadishetty Shylender |
| Flagship product | **Realex-ERP**: "The Real, Real Estate Management Software", built for open-plot sales companies |
| Claims | 500+ satisfied customers · 80%+ market share in segment · "Proven the best since 1992" · 20+ years of domain study |
| Modules | 14 (Real Estate Sales, Finance, Digital Layout, CRM, Telemarketing, Estates, HR/Payroll, Cheque Writing, Property Mgmt, Construction, Material Mgmt, Asset Mgmt, Admin, Mobile App) |
| Mobile apps | ~50 white-label client apps on Google Play (e.g. NRI Projects, Hasini Estates, Prakash Group, Harivillu Homes); Apple developer account exists |
| Clients | 159 logos on the Clients page |
| Recognition | ET Excellence Telangana 2026 · CIO Insider "10 Most Recommended Real Estate Technology Solution Providers 2020" · Times of India and other magazine features |
| Email | info@marami.biz |
| Phones on site | +91 99490 85886 (header) · +91 73311 36222 · +91 73311 46222 · +91 98483 54194 · WhatsApp to 73311 46222 and 91775 58811 |

---

## 3. Current Sitemap

| URL | Purpose | Status |
|---|---|---|
| `/` (`index.html`) | Home | 200 |
| `/about-us.html` | About | 200 |
| `/products.html` | All 14 Realex-ERP modules in tabs | 200 |
| `/Blog.html` | Press/award images (not a blog) | 200 (`/blog.html` → 404, case-sensitive) |
| `/clients.html` | 159 client logos | 200 |
| `/contact-us.html` | Map + WhatsApp form + address | 200 |
| `/enquiry.html` | Second WhatsApp form | 200 |
| `/privacypolicy.html`, `/termsandconditions.html`, `/Disclaimer.html` | Legal (generic template, last updated Nov 2023) | 200 |
| Razorpay refund policy | External link | — |
| `/robots.txt` | — | **404** |
| `/sitemap.xml` | Auto-generated in Apr 2023, 8 URLs | 200 |

---

## 4. Page-by-Page Findings

### Home
- **Structure:** top bar (logo, phone, email, 5 social icons) → cyan nav bar → Revolution Slider (3 slides: _"The Real, Real Estate Management Software"_, _"Assured Business Ready Application"_, _"Efficient Support, Better Business"_) → client logo carousel → About text with CIO certificate → "All Products" grid of 12 tiles → stock-photo collage → one-line footer.
- No call to action in the hero: no "Book a demo" or "Call now" button.
- The 12 product tiles all link to the same `products.html` and don't jump to the module.
- The first client logo links to `#`. The rest link to `clients.html`.
- No numbers, testimonials, awards strip, screenshots of the real software, or video.
- The footer only has a copyright line and legal links: no address, products, quick links or socials.
- A broken image request: `assets/img/Home/bbbb.png` → 404.

### About Us
- Four paragraphs of generic copy plus a magazine-clipping image.
- Missing: founder/MD story, timeline (1992 → 2000 → today), mission, team, office photos, numbers.
- Typos: "more **then** 500", "an complete".

### Products
- One long page: an intro, then 14 modules in tabs, each with a paragraph and a 2-column feature table (~300 feature items in total).
- Good raw content, but it's dense, uses internal jargon (MIS, BRS, MRN) and has **no screenshots of the actual software**.
- The Google Play badge links to `play.google.com/console/...`, the developer admin console. **Public visitors can't open it.**
- "Asset Management" copy is a generic definition of real-estate asset management, not a description of the feature.
- Typos: "Reconcillation", "Remainders" (Reminders), "Varience", "Brouchers", "there joining", "Enquires".

### Blog
- **Not a blog.** It holds 13 large press/award images with no text.
- **~12.5 MB** page weight (Mag1.png 2.4 MB, Mag2.png 2.1 MB, Smag2.jpg 1.7 MB…).
- Zero indexable text, so no SEO value. The nav label says "Blog" on this page and "Blogs" on the others.

### Clients
- The H1 says **"Our Expert"**, which is the wrong label.
- 159 logos with **no alt text and no names**: not searchable, filterable or accessible.
- 188 HTTP requests, ~3 MB.

### Contact Us
- A Google Maps embed (satellite view), address and four phone numbers.
- The form (Name, Mobile, Message) calls `sendWhatsApp()`, which opens **two WhatsApp tabs** (917331146222, 919177558811). Browsers usually block the second popup. Nothing is emailed or stored.
- Validation uses `alert()` popups.

### Enquiry
- A second form (Name, Email, Contact, Subject, Enquiry) that does the same WhatsApp-only submit.
- A JS error on load: `gtag is not defined`, because the Google Ads conversion snippet runs before gtag loads. **The Ads conversion isn't being tracked.**
- `<link rel="canonical" href="https://marami.biz/enquiry">` points to a URL that **returns 404**.
- The footer says © 2025. Every other page says © 2026.

### Legal pages
- Generic generator text (EU/US clauses), not tailored to Indian law or to the DPDP Act 2023.
- A broken HTML comment shows up as visible text in the nav: `Technical Development Tools -->`.
- Footer links use Windows backslashes (`..\privacypolicy.html`).

---

## 5. Design & UX

| Area | Observation |
|---|---|
| Visual style | 2015-era template, stock illustrations, clip-art 3D "question man", busy hero |
| Brand colours | Cyan `#01B1D7` (primary), navy `#031A42`, grey text `#828181` |
| Contrast | Body text `#828181` on white is **3.9:1**, below WCAG AA's 4.5:1 |
| Typography | Source Sans Pro (body) + Merriweather (headings). The serif/sans mix looks dated |
| Logo | Raster JPG, 226×67, too small for retina screens. **Need SVG/hi-res from client** |
| Hierarchy | No clear value proposition or primary CTA. Proof points are buried in paragraphs |
| Navigation | Six items plus an Enquiry button. "Enquiry" and "Contact" overlap |
| Consistency | Header/footer copied into every HTML file and drifting apart: Play Store link has **4 different URLs** across pages, Facebook link differs, copyright year differs |
| Social | LinkedIn points to a personal `/in/` profile, not a company page. Twitter icon is the old bird (now X) |

### Mobile (375px)
- The header stacks logo, phone, email, socials and a "MENU" bar, filling **the whole first screen (~430px)** before any content.
- The hero slider shrinks to 139px, **hides all hero text**, and overlaps the menu bar.
- Client logos render oversized, one per screen.
- `user-scalable=0, maximum-scale=1` **blocks pinch-zoom**, an accessibility failure.
- 7 tap targets are smaller than 32px.

---

## 6. Technology

| Layer | Current |
|---|---|
| Hosting | GoDaddy cPanel shared hosting (Apache, server `p3plzcpnl487034`) |
| Pages | Hand-written static `.html`, no CMS, no templating |
| CSS | Bootstrap 3-era (117 KB) + Revolution Slider CSS (80 KB) + style.css (85 KB) + responsive.css, Font Awesome 5.8.1, Flaticon |
| JS | jQuery (96 KB), Revolution Slider (215 KB), Owl Carousel, Isotope, Fancybox, WOW.js, validate.js |
| Fonts | Google Fonts: Source Sans Pro (10 weights), Merriweather (6 weights) |
| Tracking | GA4 `G-YRKC1V63N0`, Google Ads `AW-11249104229` (broken on Enquiry), Meta Pixel `607102194521042`, GoDaddy tccl |
| Forms | Client-side JS that opens `wa.me` links. No backend |
| Compression | gzip on |

> Keep the GA4, Ads and Meta Pixel IDs in the new site so reporting stays continuous.

---

## 7. SEO Audit

| # | Issue | Severity |
|---|---|---|
| 1 | `http://` serves 200, no redirect to HTTPS | High |
| 2 | `www.marami.biz` and `marami.biz` both serve 200 (duplicate content) | High |
| 3 | `robots.txt` missing (404) | Medium |
| 4 | sitemap.xml stale (Apr 2023), lists both `/` and `/index.html`, misses legal pages | Medium |
| 5 | Homepage has **no H1**. Slider headings are H2/H3, repeated 3× | High |
| 6 | All 14 modules on one URL, so no page can rank for "real estate CRM", "plot layout software", "real estate accounting software" etc. | High |
| 7 | **0 of ~160 images have alt text** | Medium |
| 8 | No Open Graph or Twitter Card tags, so shared links show no preview | Medium |
| 9 | JSON-LD broken: `address.@type` is `"1-8-308/1/2"`, `addressCountry` is `"Country"`, `sameAs` has `https://https://`, phone differs from header | Medium |
| 10 | `meta keywords` stuffed with 30+ phrases (ignored by Google, looks spammy) | Low |
| 11 | Homepage title "Real Estate Management Software" has no brand. Other titles are inconsistent | Medium |
| 12 | Blog page has zero text content | Medium |
| 13 | Enquiry canonical points to a 404 | Medium |
| 14 | 404 page is a bare "404 Not Found" text response | Low |
| 15 | `.html` URLs with mixed case (`Blog.html`, `Disclaimer.html`) | Low |

---

## 8. Performance

| Page | Requests | Weight | Main problems |
|---|---|---|---|
| Home | 94 | ~1.2 MB | ~290 KB render-blocking CSS, 310 KB jQuery + slider JS, 1 broken image |
| Blog | 44 | **~12.5 MB** | Uncompressed PNG/JPG scans at 1600×2100 |
| Clients | 188 | ~3 MB | 159 separate logo files, no lazy loading or sprites |
| Products | — | — | 14 module banners + 16 icons, all loaded up front |

- Server response time is ~1 s per HTML request (shared hosting, measured from India).
- No modern image formats (WebP/AVIF), no responsive `srcset`, no lazy loading.

---

## 9. Security & Compliance

- No HTTPS enforcement and no HSTS.
- No security headers (CSP, X-Frame-Options, Referrer-Policy).
- The Meta Pixel and GA load without a cookie consent banner. The site's own privacy policy mentions cookies.
- The privacy policy isn't aligned with India's **DPDP Act 2023**.

---

## 10. Content Assets to Carry Over

| Asset | State | Action |
|---|---|---|
| 14 module descriptions and ~300 feature items | Good raw content, typos | Rewrite into benefit-led copy, one page per module (full text in `content-inventory.md`) |
| 159 client logos | No names | Rename files to client names, add alt text, convert to WebP |
| Awards & press (13 images) | Huge files | Compress and turn into an "Awards & Media" page with captions |
| ~50 Play Store client apps | Not shown on the site at all | New **"Mobile Apps" portfolio** section, a big differentiator |
| Logo | Low-res JPG | Ask client for SVG/AI source |
| Software screenshots | **None on site** | Ask client for real Realex-ERP screenshots and app screens (most important asset for conversion) |
| Testimonials / case studies | None | Collect 3–6 from top clients |

---

## 11. Recommended Redesign (Next.js)

### Proposed sitemap
```
/                                   Home
/realex-erp                         Product overview
/realex-erp/[module]                14 module pages (sales, finance, digital-layout, crm,
                                    telemarketing, estates, hr-payroll, cheque-writing,
                                    property-management, construction, material-management,
                                    asset-management, admin, mobile-app)
/mobile-apps                        White-label app portfolio (~50 apps)
/clients                            Searchable client wall
/about                              Story 1992→today, MD message, timeline
/awards                             Awards & media (replaces "Blog")
/blog                               Real articles (MDX), phase 2
/contact                            Contact + enquiry merged (form, map, all numbers)
/book-a-demo                        Short demo-request form
/privacy-policy  /terms  /disclaimer  /refund-policy
```
Add 301 redirects from every old `.html` URL, plus `http→https` and `www→non-www`.

### Homepage blueprint
1. Sticky header with logo, nav, phone and a **"Book a Free Demo"** button. A clean drawer on mobile.
2. Hero: one clear headline ("Complete ERP for Open-Plot Real Estate Companies"), a subline, two CTAs (Demo / WhatsApp), and a **real dashboard screenshot** in a device frame.
3. Stats strip: 30+ years · 500+ clients · 80% segment share · 50+ client apps.
4. Client logo marquee.
5. Module grid: 14 cards with icon, one line each, linking to the module pages.
6. Feature spotlight: **Digital Layout** (colour-coded interactive plot map, the unique selling point), Associate commission engine, Mobile app.
7. "How we onboard you": demo → data migration → training → support.
8. Awards & media strip.
9. Testimonials.
10. Final CTA band, then a rich footer (address, products, quick links, socials, legal).
11. Floating WhatsApp button on every page.

### Tech stack
| Concern | Choice |
|---|---|
| Framework | Next.js (latest, App Router) + TypeScript |
| Styling | Tailwind CSS + shadcn/ui components, Motion for subtle animation |
| Content | Typed data files / MDX for modules, clients, apps, awards (no CMS needed at first) |
| Images | `next/image`, assets converted to WebP/AVIF |
| Fonts | `next/font`, e.g. Plus Jakarta Sans / Inter (one family, self-hosted) |
| Forms | React Hook Form + Zod → email to info@marami.biz + store the lead (Sheet/DB/Realex CRM API) + WhatsApp as optional follow-up |
| SEO | Metadata API, `sitemap.ts`, `robots.ts`, JSON-LD (Organization, LocalBusiness, SoftwareApplication, BreadcrumbList), OG images |
| Analytics | Keep GA4, Ads conversion (fixed) and Meta Pixel, behind a consent banner |

### Design direction
- Modern B2B SaaS look: lots of white space, large type, real product imagery instead of stock clip-art.
- Keep the brand: cyan `#01B1D7` as accent, navy `#031A42` as the dark base, and darker greys for text so it passes AA.
- Optional **Telugu language toggle**: most target clients are Telugu-speaking real-estate firms.

---

## 12. Decisions Needed Before Building

1. **Hosting:** (a) **Vercel**, which gives full Next.js features: server-side forms, image optimisation, redirects. Or (b) stay on **GoDaddy cPanel** with static export (`output: 'export'`). Static export means no server actions, so forms need a PHP mail script or a form service, and redirects go in `.htaccess`.
2. **Lead destination:** email only, email + Google Sheet, or push into their own Realex CRM?
3. **Assets from client:** SVG logo, real software screenshots, testimonials, client names for the logos.
4. **Official phone numbers:** which of the five numbers to show where.
5. **Scope of phase 1:** all 14 module pages now, or overview + top 5 first?
