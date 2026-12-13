# Marami Infotech: New Website Plan (v1)

_Prepared 13 Dec 2026 · Stack: Next.js (App Router) · Companion docs: `site-analysis.md`, `content-inventory.md`_

> **Status:** plan for approval. Nothing has been built yet. Items marked **[verify]** need confirmation from Marami. Items marked **[asset]** need material from them.

---

## 0. Goals

| Goal | Measure |
|---|---|
| Reposition Marami as **the modern tech leader in real estate software** (not a 2015 IT-services site) | First impression feels like a 2026 SaaS product |
| Turn visitors into demos | Primary CTA **Book a free demo**. Secondary: WhatsApp, call, branded-app enquiry |
| Show proof up front | 30+ years · 500+ clients · ~80% of TS/AP plot companies · 50+ branded apps · awards · founder story |
| Win search | Rank for "real estate ERP / CRM software", "plot layout software", "real estate accounting software" + Hyderabad / Telangana / AP |
| Be fast despite the animation | Mobile Lighthouse ≥ 90 · LCP < 2.0 s · CLS < 0.05 · INP < 200 ms |

**Audiences**
1. **Owners / MDs** of open-plot and villa developers in Telangana and AP. They decide, and they want trust, references and ROI.
2. **Accounts / CRM / sales managers.** They want feature depth (module pages).
3. **Marketing heads.** They want the branded mobile app and lead management.
4. **Associates / agents.** They want to download the associate app.

---

## 1. Brand Identity

### 1.1 Brand idea: _"Real estate, in real time."_
The old tagline _"The Real, Real Estate Management Software"_ becomes the core idea: **real data, real time, real results.**
**Personality:** a trusted veteran with a startup's energy. Experienced, precise and warm (Telugu roots), always looking ahead.

| Line | Use |
|---|---|
| **Real estate, in real time.** | Master tagline (logo lock-up, OG images, footer) |
| The operating system for real estate companies. | Hero headline |
| The Real, Real Estate Software. Since 1992. | Heritage line (About, footer) |

### 1.2 Logo
- **Keep the existing mark** (M monogram + red "i" dot). Modernise how it is used; don't replace it.
- **[asset]** Get the vector (AI/SVG) from Marami. If they don't have one, we redraw it as SVG (two cyan diagonal strokes, teal bar, red dot).
- Variants: full horizontal · compact (mark + "Marami") · mark only (favicon, app icon, loader) · all-white for dark sections.
- Clear space = 2 × the red dot's diameter. Minimum width: 120 px (full), 24 px (mark).
- Never stretch it, recolour the dot, or place it on a busy photo without a scrim.

### 1.3 Colour palette (sampled from the logo's pixels)
Logo source colours: **Cyan `#01B8D0`** · **Deep Teal `#0E5767`** · **Signal Red `#E7362F`**

**Core tokens**

| Token | Hex | Role |
|---|---|---|
| `cyan-500` **Marami Cyan** | `#00B8D4` | Primary brand colour, glows, highlights, primary button fill (with dark text) |
| `teal-600` **Deep Teal** | `#0E5767` | Secondary brand colour, buttons with white text, light-mode headings accent |
| `red-500` **Signal Red** | `#E7362F` | Accent only, ≤ 5 % of any screen: live dots, "booked" plots, badges |
| `abyss` | `#031318` | Dark section background (deep teal-black) |
| `deep` | `#06222A` | Dark surface / cards on dark |
| `raised` | `#0A2F38` | Raised dark surface, borders on dark |
| `ink` | `#0B1F24` | Body text on light |
| `slate` | `#4B6168` | Secondary text on light (6.8 : 1 on white ✓) |
| `line` | `#DCE7EA` | Borders on light |
| `mist` | `#F2F8F9` | Light section background |
| `white` | `#FFFFFF` | Light base |

**Cyan scale:** 50 `#E6FAFD` · 100 `#C2F2F9` · 200 `#8EE6F3` · 300 `#4FD6EA` · 400 `#1EC6DE` · **500 `#00B8D4`** · 600 `#0095AD` · 700 `#007488` · 800 `#075B6A` · 900 `#0B4A56` · 950 `#042F37`

**Plot status colours** (used in product UI and the layout demo)
Available `#00B8D4` cyan · Booked `#F5A524` amber · Registered `#10B981` green · Sold / Blocked `#E7362F` red · Reserved / Corner `#8EE6F3` outline

**Gradients**
- **Marami Flow:** `linear-gradient(135deg, #00B8D4 0%, #0E5767 100%)` for CTA bands and highlights
- **Aurora** (dark hero): slow-moving radial blobs. Cyan 500 @ 35 %, Teal 600 @ 50 %, Red 500 @ 10 %, over `abyss`, plus a grain overlay
- **Glow text:** `linear-gradient(90deg, #8EE6F3, #00B8D4 50%, #FFFFFF)` for one key word per dark section

**Contrast rules (WCAG AA)**
- Cyan 500 is too light for white text (2.4 : 1 ✗), so **primary buttons use cyan fill with `abyss` text** (7.9 : 1 ✓).
- Deep Teal with white text: 8.2 : 1 ✓.
- Links on light backgrounds use **cyan-700 `#007488`** (5.5 : 1 ✓). Links on dark use cyan-400.
- Red with white text is 4.2 : 1, so use it only for large text, badges and dots, never small body text.

### 1.4 Typography

| Role | Font | Notes |
|---|---|---|
| Display + UI | **Geist** (variable) | Headings 600, tracking −0.03 em. Body 400 at 17–18 px |
| Accent | **Instrument Serif _Italic_** | 1–2 words per headline (e.g. "_real estate_", "_since 1992_"). This grotesk + serif-italic mix is a defining 2026 look |
| Data / labels | **Geist Mono** | Eyebrows, stats, plot numbers, ₹ values. Uppercase eyebrows, tracking 0.08 em |
| Telugu | **Noto Sans Telugu** | EN / తెలుగు toggle, Telugu greeting accents |

Fluid scale: Display `clamp(3rem, 7vw, 6.5rem)` · H1 `clamp(2.5rem, 5vw, 4.5rem)` · H2 `clamp(2rem, 3.5vw, 3.25rem)` · H3 `1.5rem` · Body-lg `1.25rem` · Body `1.0625rem` · Small `0.875rem` · Eyebrow `0.75rem` mono.
All fonts load through `next/font` (self-hosted, no layout shift).

### 1.5 Brand motifs (the visual language)
1. **The Signal Dot.** The red dot from the logo becomes the signature: a pulsing live indicator, the marker before every eyebrow, the cursor follower, the map pin and the "booked" plot marker.
2. **The Plot Grid.** An isometric grid of land plots (the core product is layouts). Used for the 3D hero field, faint section backgrounds, the loader and the 404 page.
3. **The M-Stripe.** The diagonal strokes of the M monogram become a 45° stripe pattern for dividers, button shine sweeps and image reveal masks.
4. **Liquid glass panels.** Frosted cards floating over the aurora, showing live data (bookings, collections, approvals).
5. **Grain + 1 px grid** on dark sections for a tactile, premium tech feel.

### 1.6 Imagery rules
- **Real product UI first:** dashboard, layout and mobile app in device frames. **[asset]** Real Realex-ERP screenshots are the single most important asset.
- **People:** real photos of the founder and team, warm-toned with a light teal duotone grade so every photo feels consistent.
- **Real estate context:** drone shots of open-plot ventures with **cyan wireframe plot boundaries drawn over them** ("digital twin" look). **[asset]** Client venture photos with permission, or licensed stock.
- **Icons:** Lucide line icons (1.5 px), plus 5 custom glass-style 3D icons for the product suites.
- **Banned:** clip-art people, the 3D "question man", handshake stock photos.

### 1.7 Voice & tone
- Clear, confident and specific. **Numbers over adjectives.**
- Talk to the owner: "your ventures", "your associates", "your collections".
- Drop the jargon: "MIS" → "live reports", "BRS" → "bank reconciliation", "Turn-key project" → "complete platform".
- Example: ✗ _"We are a complete service technology consulting company…"_ → ✓ _"One platform for plots, people and payments."_

---

## 2. Sitemap & Navigation

```
/                              Home
/realex-erp                    Product overview (Realex-ERP platform)
/realex-erp/[module]           14 module pages (template-driven)
/mobile-apps                   Associate app + white-label app portfolio (50+)
/clients                       Client wall, map, testimonials
/about                         Story, founder, timeline, values, team
/awards                        Awards & media (replaces old "Blog")
/contact                       Contact (old Contact + Enquiry merged)
/book-a-demo                   2-step demo request
/insights          (phase 2)   Real articles (MDX), SEO
/careers           (optional)  Open roles
/privacy-policy  /terms  /disclaimer  /refund-policy
```

**Header:** Logo · **Product ▾** (mega menu) · Mobile Apps · Clients · About · Awards · Contact · `EN | తె` · **[Book a demo]**

**Product mega menu** (4 suites + 1 featured card)

| Sales & CRM | Land & Projects | Finance | Operations |
|---|---|---|---|
| Real Estate Sales | Digital Layout | Finance & Accounting | HR & Payroll |
| CRM | Estates (Land & Legal) | Cheque Writing | Material Management |
| Telemarketing | Construction | Asset Management | Admin & Security |
| Mobile App | Property Management | | |

Featured card: _"Get your own branded app →"_ with a phone mockup.

**Module slugs:** `real-estate-sales`, `crm`, `telemarketing`, `mobile-app`, `digital-layout`, `estates`, `construction`, `property-management`, `finance`, `cheque-writing`, `asset-management`, `hr-payroll`, `material-management`, `admin-security`

**Footer:** giant "MARAMI" wordmark · Product · Company · Resources · Contact (address, phones, email, hours) · socials · legal · _"Built in Hyderabad. Since 1992."_

**Global elements:** floating WhatsApp button · scroll progress bar · red-dot cursor (desktop) · cookie consent · page transitions.

---

## 3. Homepage, Section by Section

> Rhythm: **dark → light → dark → light**. The page alternates between abyss and mist/white sections so it stays dramatic without being heavy.

### S0 · Preloader (first visit only, max 1.2 s)
- **Animation:** the M monogram strokes draw in (SVG stroke-dashoffset). The red dot drops in with a small bounce. A cyan panel wipes up to reveal the hero.
- Stored in `sessionStorage` so it never repeats. Skipped when the user prefers reduced motion.

### S1 · Header
- **Layout:** transparent full-width over the hero. On scroll it **morphs into a floating glass pill** (blur + 1 px border), hides on scroll-down and reappears on scroll-up.
- **Mega menu** opens with a spring scale + stagger.
- **Book a demo** is a magnetic button with an M-stripe shine sweep.

### S2 · Hero: "Live Layout" (dark, full viewport)
**Content**
- Eyebrow chip: `● ET EXCELLENCE AWARD · TELANGANA 2026` (red dot pulses)
- **H1:** The operating system for _real estate_ companies.
- Sub: Realex-ERP brings plot sales, associates, collections, accounts and approvals into one platform. Built in Hyderabad and trusted by 500+ developers since 1992.
- CTAs: **[Book a free demo]** · **[▶ Take the 2-minute tour]** (video modal) **[asset: product video]**
- Micro-trust: `★ 4.6 Google rating [verify] · 30+ years · Telugu & English support`

**Visual: 3D Plot Field**
- An isometric field of about 400 land plots (React Three Fiber). Plots change status live, cyan → amber → red dot, as if bookings are happening right now. The camera tilts gently with the mouse.
- **Liquid-glass notification toasts** float in and out (sample data, fictional names):
  - `Plot B-117 booked · Sri Sai Venture · ₹14,80,000`
  - `Commission ₹42,300 credited · Associate team`
  - `Cheque #004512 cleared · auto-reconciled`
  - `Site visit confirmed · Sun, 11:00 AM`
- Aurora gradient + grain behind it.

**Animation:** the headline rises word by word from a mask (40 ms stagger). The serif word blurs in. CTAs fade up. The plot field rises from flat to isometric over 1.2 s.
**Mobile / reduced motion:** a static pre-rendered plot-field image (AVIF) with CSS-only toasts.

**Bottom of hero, "Trusted by" logo marquee:** two rows moving in opposite directions, edge fade masks, pause on hover.

### S3 · Proof stats (light)
Five animated counters in mono numerals, counting up when in view:

| Number | Label |
|---|---|
| **30+** | years building real estate software (since 1992) |
| **500+** | real estate companies served |
| **~80%** | of open-plot companies in Telangana & AP **[verify]** |
| **50+** | branded mobile apps launched |
| **14** | integrated modules |

### S4 · Problem → Solution scroll story (dark, pinned)
- **H2:** Spreadsheets, registers and WhatsApp groups _don't scale._
- Text steps crossfade while the section stays pinned and the visual is scrubbed by scroll:
  1. "Bookings in one Excel. Collections in another."
  2. "Associate commissions worked out by hand, and disputed every month."
  3. "Nobody knows which plot is *really* available right now."
  4. **"Realex connects it all."**
- **Animation (GSAP ScrollTrigger):** scattered chaos objects (spreadsheet tiles, paper registers, chat bubbles, calculator) float apart, then **fly into a single dashboard frame** and snap into widgets as the user scrolls.

### S5 · Product suites: Bento grid (light)
- **H2:** Everything a real estate company runs on. _Connected._
- **Bento tiles**, each with a mini live animation inside:

| Tile | Copy | Inner animation |
|---|---|---|
| **Sales & CRM** (large) | Every enquiry, booking, payment and commission in one place, from first call to registration. | Commission tree branching, with ₹ values ticking up |
| **Land & Projects** | Land deals, approvals, layouts and construction, tracked venture by venture. | Plot outlines drawing in |
| **Finance** | Real estate accounting with TDS, cost centres and auto bank reconciliation. | Ledger rows sliding in, a "reconciled ✓" stamp |
| **Operations** | Payroll, inventory and role-based security for the whole team. | Toggle switches and a permission matrix |
| **Mobile** (tall) | Associates book plots and track commissions from their phone. | Phone screen auto-scrolling |

- **Hover:** a cursor spotlight inside the card plus an animated border beam (conic-gradient). Each tile links to its suite or modules.

### S6 · Signature feature: Interactive Digital Layout (dark)
- Eyebrow: `● SIGNATURE FEATURE`
- **H2:** See your entire venture _at a glance._
- Body: Every plot on your layout is linked to live bookings and payments. Hover to see who owns it, what's due and which way it faces. Share vacant plots with buyers in one click.
- **Interactive SVG layout:** roads, about 120 plots and a park.
  - Hover a plot → a glass tooltip shows Plot no · Area (sq. yd) · Facing · Status · Due.
  - Filter chips: _Available · Booked · Registered · Corner · East-facing_. Non-matching plots dim.
  - On entering view, plot boundaries **draw line by line**, then the status colours fill in.
- CTA: **See it with your own layout →** (/book-a-demo)
- This is the "wow" moment and the main differentiator. No competitor site shows this interactively.

### S7 · Workflow tour: sticky scroll (light)
- **H2:** From first call to _final registration._
- Steps on the left with a progress line. On the right, a device frame swaps screens as you scroll:
  1. **Capture every lead.** Telemarketing and CRM assign calls, track follow-ups and score telecallers.
  2. **Site visit & booking.** Associates request visits and book plots from the app.
  3. **Collections & commissions.** Payments, cheques, TDS and team-wise commissions calculate themselves.
  4. **Registration & handover.** Sale deeds, documents and property updates for the buyer.
- **[asset]** 4 real screenshots (desktop or mobile).

### S8 · Branded mobile apps (dark)
- Eyebrow: `● BRANDED MOBILE APPS`
- **H2:** Your company. _Your app._
- Body: 50+ developers give their associates and customers a branded Android and iOS app, with vacant plots, bookings, site visits, commissions and ledgers in their pocket.
- Feature chips: Digital venture layout · Plot booking request · Day collections · Site-visit approvals · Associate commissions · Member ledger · Brochures & greetings
- **Animation:** three phones fan out from a stack and rotate slightly with scroll. Their screens auto-scroll.
- **App-icon marquee** of real client apps with Play Store ratings (e.g. Harivillu Homes 4.9, Hasini Estates 5.0, NRI Projects 4.8).
- CTAs: **[Get your branded app]** · **[See all apps →]** (/mobile-apps)

### S9 · Founder (light, editorial)
- Eyebrow: `● OUR FOUNDER`
- **H2:** It started with _₹10,000_ and one promise.
- Body: In 1991, three friends from NIIT put in ₹10,000 each to start Exnora Infosys. A year later, a real estate company asked for accounting software that understood plot sales. We promised to build exactly what they needed. That software became **Realex**, and that 1992 customer is still with us today.
- Pull quote _(paraphrased from the CIO Insider interview, **[verify] wording**)_:
  > "I have never looked back. I thank every customer who has kept us in business with their trust since 1992."
  > **Shylender Tadishetty**, Founder & Managing Director **[verify title]**
- Founder portrait: background-removed cutout standing in front of a giant outlined **"1992"**.
- CTA: **Read our story →** (/about)
- **Animation:** the portrait reveals through a diagonal M-stripe mask wipe with a subtle parallax. The quote's words **fill from slate to ink as you scroll** (scroll-linked text highlight). The signature SVG draws itself **[asset: signature scan, optional]**.

### S10 · Timeline (dark, horizontal scroll)
Pinned horizontal scroll. Each year is a huge outlined number that fills with cyan when active, and a red dot travels along the line.

| Year | Milestone |
|---|---|
| **1991** | Three NIIT friends start **Exnora Infosys** with ₹10,000 each. First product: **FINEX** accounting |
| **1992** | First real estate client. **REALEX** is born |
| **1990s** | Product family grows: FINEX, PAYEX, COUREX, COOPEX, BOOKEX, FUNDEX, WATEX |
| **2002** | Becomes **Marami Infotech Limited** |
| **2019** | Branded mobile apps on Android & iOS **[verify year]** |
| **2020** | CIO Insider: _10 Most Recommended Real Estate Technology Solution Providers_ |
| **2026** | **ET Excellence Telangana 2026** award · featured in The Economic Times (18 Aug 2026) |
| **Next** | Pan-India expansion and new value-added products |

### S11 · Awards & media (light)
- **H2:** Recognised by _industry & press._
- Cards: ET Excellence Telangana 2026 · The Economic Times feature · CIO Insider Top 10 (2020) · magazine features.
- **Animation:** cards sit tilted at ±6°. On hover they straighten, lift with 3D perspective and get a shine sweep. Click opens a lightbox with the compressed scan and a 2-line summary.

### S12 · Testimonials (dark)
- **H2:** Developers who've grown _with us._
- Three vertical marquee columns moving at different speeds. Each card has quote, name, company and logo.
- **[asset]** 6–9 short quotes from top clients (name, role, company, photo optional). The 1992 customer would be a great one.

### S13 · Why Marami (light)
Six cards with icons:
1. **Built only for real estate.** 30+ years of plot-sales know-how built into the product.
2. **Customers for life.** Our first customer from 1992 is still with us.
3. **Local, on-site support.** A Hyderabad team that supports you in Telugu and English.
4. **Your data, migrated.** We move your Excel and legacy data for you.
5. **Shaped to your workflow.** Your commission structures, formats and letters.
6. **Secure by design.** Role-level permissions, data locking and backups.

### S14 · How onboarding works (light)
Steps: **Free demo → Requirement study → Setup & data migration → Training & go-live → Ongoing support** **[verify process]**
- **Animation:** the connecting SVG path draws as you scroll. Step icons pop with a spring.

### S15 · FAQ (light)
Accordion with smooth height and a plus→minus morph. FAQPage JSON-LD for SEO.
1. Is Realex-ERP only for open-plot companies? _(Built for open plots. Villas and apartments are covered by the Construction module.)_
2. Can it handle multiple ventures and commission structures? _(Yes, multi-venture and multiple commission structures are built in.)_
3. Is there an app for associates and customers? _(Yes, Android and iOS, and it can carry your own branding.)_
4. Cloud or on-premise? **[verify]**
5. How long does implementation take? **[verify]**
6. Can you migrate our data from Excel? _(Yes.)_
7. Do you train our staff in Telugu? **[verify]**
8. How is pricing decided? _(Based on modules and users. Request a custom quote.)_ **[verify]**

### S16 · Final CTA (dark, aurora)
- **H2:** Ready to see your business _in real time?_
- Sub: Get a free, personalised demo using your own venture layout.
- CTAs: **[Book a free demo]** · **[WhatsApp us]** · `+91 73311 36222` **[verify main number]**
- **Animation:** the aurora moves, the plot grid floor scrolls slowly, and the magnetic buttons respond to the cursor.

### S17 · Footer
- A giant outlined **MARAMI** wordmark that **fills with the Marami Flow gradient** as you reach the bottom.
- Columns: Product · Company · Resources · Contact · socials. Legal row with © year generated automatically.

---

## 4. Other Pages

### 4.1 `/realex-erp`: Platform overview
1. **Hero:** "One platform for _plots, people and payments._" with a dashboard video in a browser frame and CTAs.
2. **4 suites + mobile:** large alternating rows with screenshot and bullets.
3. **All 14 modules grid:** icon, name and one-liner (below), linking to each module page.
4. **Built for how you sell:** multi-venture, multiple commission structures, SMS/email alerts, Telugu support.
5. **Security & deployment:** permissions, data locking, backups, cloud/on-prem **[verify]**.
6. **Integrations** **[verify]**: SMS gateway, email, WhatsApp, payment gateway (Razorpay), Tally export?
7. **Pricing approach:** "Custom quote based on modules & users", then CTA.
8. FAQ + final CTA.

**Module one-liners**

| Module | One-liner |
|---|---|
| Real Estate Sales | Every customer, plot, payment and associate commission, from booking to registration, in one ledger that never resets with the financial year. |
| CRM | Know every customer's history, dues, plot and birthday before you pick up the phone. |
| Telemarketing | Turn cold-call lists into site visits with assigned calls, follow-ups and telecaller scorecards. |
| Mobile App | Associates book plots, request site visits and track commissions from their phone. |
| Digital Layout | Your venture layout, live: colour-coded plots linked to bookings and payments. |
| Estates (Land & Legal) | Land purchases, landlord payments, agreements, approvals and scanned documents in one place. |
| Construction | Villa and apartment budgets, loan approvals, add-on works and progress, tracked per unit. |
| Property Management | Give buyers live photos, updates and value insights on their property, no site visit needed. |
| Finance & Accounting | Full accounting built for real estate: multi-level ledgers, cost centres, TDS and auto bank reconciliation. |
| Cheque Writing | Error-free cheque printing across banks, with post-dated cheque control and a full audit trail. |
| Asset Management | Track company assets, their value and returns across ventures. **[verify: current copy is generic]** |
| HR & Payroll | Attendance, salaries, PF, ESI, PT and payslips: compliance-ready payroll for your whole team. |
| Material Management | Indents, purchase orders, stock and site-to-site movement, with reorder alerts. |
| Admin & Security | Menu- and button-level permissions, data locking, time-based access and backups. |

### 4.2 `/realex-erp/[module]`: Module page template
Every module page is generated from `content/modules.ts`, which is pre-filled from `content-inventory.md`.
1. **Hero:** suite eyebrow, module name, one-liner, 3D glass icon, CTAs, breadcrumb.
2. **3 key benefits:** outcome-led cards (e.g. "Zero commission disputes").
3. **Visual:** screenshot or mini interactive mock (e.g. the layout demo on `digital-layout`).
4. **Features:** the existing feature lists (≈ 20–60 per module) **regrouped into 3–5 themed groups** with icons. Collapsible on mobile.
5. **Reports you get:** chip cloud.
6. **Works with:** related modules.
7. **CTA band** + module-specific FAQ.
- SEO: unique title and description, SoftwareApplication + BreadcrumbList JSON-LD.

### 4.3 `/mobile-apps`
1. **Hero:** "Put your company _in every pocket._" with a 3-phone fan.
2. **Three app experiences:** Associate · Employee · Guest/Customer. Each has a feature list taken from the Mobile App module.
3. **How a branded app is made:** Brand it → Configure modules → Publish to Play Store & App Store. Animated 3-step line.
4. **Portfolio grid:** 50+ live apps with icon, name, rating and Play Store link. Search and filter. Data in `content/apps.ts`.
5. CTA: _Get your branded app_.

### 4.4 `/clients`
1. **Hero:** big "500+" counter with the line "Real estate companies run on Realex."
2. **Animated map of Telangana & AP:** client clusters pulse in sequence (Hyderabad, Warangal, Vijayawada…) **[asset: client city list]**.
3. **Logo wall:** all 159 logos as WebP with names and alt text, searchable. Logos are greyscale and turn colour on hover.
4. **Testimonials + 2–3 case studies** (challenge → solution → result) **[asset]**.
5. CTA.

### 4.5 `/about`: Our story
1. **Hero:** "Since 1992. _Still building._" A year counter scrolls 1991 → 2026 as the hero scrolls away.
2. **Story in chapters** (scrollytelling, sticky images):
   - **Ch. 1: Three friends, ₹10,000 each (1991).** Exnora Infosys, FINEX.
   - **Ch. 2: The client who changed everything (1992).** A real estate company's request leads to REALEX. Referrals follow.
   - **Ch. 3: Standing alone (2000–2002).** Two partners leave. The first real estate client, Mr. Maramreddy Narendranath Reddy (then CMD of Marami Infotech Limited), hands over the company with its infrastructure and rights in 2002. **[verify: confirm we may name him]**
   - **Ch. 4: Leading the market (today).** About 80 % of TS/AP plot companies, 50+ apps, ET Excellence 2026.
   - **Ch. 5: What's next.** Pan-India growth, startup support, new value-added products.
3. **Founder & MD message:** large portrait, a 150-word letter and signature.
4. **Product legacy:** FINEX · PAYEX · COUREX · COOPEX · BOOKEX · FUNDEX · WATEX, shown as an animated "family tree" leading to Realex-ERP.
5. **Industries served:** real estate, plus custom builds for schools, restaurants, ad agencies, pharma distributors, hospitality and cab operators.
6. **Values:** Customers for life · Grown by word of mouth · Long-tenure team (many members 15+ years) · Always improving.
7. **Team** **[asset: photos]** · **Office** (photo + map).

### 4.6 `/awards`
- A masonry grid of awards and press. Each item has publication, date, title, a 2-line summary and a lightbox with the compressed scan.
- Items: ET Excellence Telangana 2026 (stage photo + event) · The Economic Times feature, 18 Aug 2026 ("Driving Digital Transformation in Real Estate") · CIO Insider Top 10, 2020 (certificate + interview) · other magazine features.
- All scans are recompressed from ~12 MB in total to under 1.5 MB.

### 4.7 `/contact`
- Split layout. **Left:** form with Name · Phone · Email · Company · No. of ventures · Message · Preferred contact (Call / WhatsApp / Email). **Right:** cards for Sales, Support and Office, each with phone, WhatsApp and email.
- A dark-styled map, office hours, and a Telugu greeting "నమస్కారం" accent.
- Submission: Server Action → email to info@marami.biz + lead store + success screen with a WhatsApp follow-up button. **No more popup-only WhatsApp forms.**

### 4.8 `/book-a-demo`
- **Step 1:** Name, Phone, Company. **Step 2:** modules of interest (chips), number of ventures, preferred date and time.
- Success screen: the plot grid fills with cyan dots, plus "Add to calendar" and WhatsApp buttons.
- Fires the Google Ads conversion and the Meta "Lead" event, fixing the currently broken tracking.

### 4.9 Extras
- **404:** "Plot not found". An empty plot on the grid with a red dot searching around it, and links home.
- **Legal:** rewritten for India's DPDP Act 2023 + Razorpay refund policy page.
- **`/insights`** (phase 2) SEO article ideas: _How to calculate associate commissions for plot sales_ · _Digital vs paper venture layouts_ · _RERA checklist for plotted developments in Telangana_ · _Reducing cheque bounces in plot collections_.

---

## 5. Animation System

### 5.1 Libraries
| Library | Used for |
|---|---|
| **Motion** (`motion/react`) | Component animation: reveals, hovers, layout, springs, mega menu, accordions |
| **GSAP + ScrollTrigger + SplitText** (free since 2025) | Pinned scroll stories, scrubbed timelines, horizontal scroll, kinetic text |
| **Lenis** | Smooth scrolling, synced with ScrollTrigger |
| **React Three Fiber + drei** | 3D Plot Field in the hero (lazy-loaded, desktop only) |
| CSS scroll-driven animations / View Transitions API | Cheap effects: progress bar, page transitions |

### 5.2 Motion tokens
```
ease-out     cubic-bezier(0.16, 1, 0.3, 1)     // default (expo-out)
ease-in-out  cubic-bezier(0.65, 0, 0.35, 1)
spring       { stiffness: 260, damping: 26 }
duration     120 / 240 / 480 / 800 / 1200 ms   // micro / ui / reveal / section / story
stagger      40 ms (words) · 80 ms (cards)
reveal       y 24px→0 · opacity 0→1 · blur 6px→0 · 480 ms ease-out
```

### 5.3 Component catalogue
| # | Component | Where | Trigger | Behaviour | Reduced-motion fallback |
|---|---|---|---|---|---|
| 1 | `LogoLoader` | First visit | Load | M strokes draw, red dot drops, panel wipes | Skipped |
| 2 | `KineticHeading` | All H1/H2 | In view | Words rise from a mask. The serif word blurs in | Fade only |
| 3 | `PlotField3D` | Home hero | Load + pointer | 3D plots change status, camera parallax | Static AVIF |
| 4 | `LiveToasts` | Hero | Interval | Glass notifications cycle | Static stack |
| 5 | `Aurora` | Dark sections | Continuous | Drifting gradient blobs + grain | Static gradient |
| 6 | `Marquee` | Logos, apps | Continuous | Infinite scroll, pause on hover, edge fade | Static grid |
| 7 | `CountUp` | Stats | In view | Numbers count up with easing | Final number |
| 8 | `ScrollStory` | Problem→Solution | Scroll (pinned) | Chaos objects assemble into a dashboard | Static before/after |
| 9 | `SpotlightCard` + `BorderBeam` | Bento, cards | Hover | Cursor spotlight + travelling border light | Static border |
| 10 | `LayoutPlayground` | Signature feature | View + hover | Plot lines draw, tooltips, filters | Interactive, no draw-in |
| 11 | `StickyTour` | Workflow | Scroll | Step progress, screen crossfade | Stacked list |
| 12 | `PhoneFan` | Mobile apps | View + scroll | Phones fan out, screens scroll | Static fan |
| 13 | `MaskReveal` | Founder, images | In view | Diagonal M-stripe wipe | Fade |
| 14 | `ScrollHighlightText` | Founder quote | Scroll | Words fill slate → ink | Full ink |
| 15 | `HorizontalTimeline` | Timeline | Scroll (pinned) | Horizontal scroll, years fill | Vertical list |
| 16 | `TiltCard` | Awards | Hover | 3D straighten + lift + shine | Flat |
| 17 | `MarqueeColumns` | Testimonials | Continuous | 3 vertical columns, different speeds | Static grid |
| 18 | `PathDraw` | Onboarding | Scroll | Connector path draws, icons pop | Drawn |
| 19 | `MagneticButton` | Primary CTAs | Hover | Follows the cursor slightly, shine sweep | Plain hover |
| 20 | `SignalCursor` | Desktop global | Pointer | Red dot follower that grows on links | Off |
| 21 | `ScrollProgress` | Global | Scroll | Cyan gradient bar at top | Same |
| 22 | `PageTransition` | Route change | Navigate | View Transition: cyan panel wipe with dot | Instant |
| 23 | `HeaderMorph` | Global | Scroll | Full bar → glass pill, hide/show | Static pill |
| 24 | `WordmarkFill` | Footer | In view | Outline "MARAMI" fills with gradient | Filled |
| 25 | `MapPulse` | Clients | In view | TS/AP client clusters pulse | Static dots |
| 26 | `NumberTicker` | Hero toasts | Interval | ₹ values roll | Static |

### 5.4 Performance & accessibility rules
- **The 3D hero only loads when:** desktop with a fine pointer + WebGL is available + no `prefers-reduced-motion` + no Save-Data. It loads after LCP in an idle callback. Everyone else gets the static image.
- Home page initial JS target < 180 KB gzipped (the 3D chunk is separate and lazy).
- All content is server-rendered and readable without JS. Animations only enhance it.
- `prefers-reduced-motion` turns off parallax, scrubbing, 3D, marquees and the cursor.
- Every pinned section is tested on low-end Android. Pinning is disabled under 768 px where it hurts usability.
- Images via `next/image` (AVIF/WebP, `sizes`, lazy). Logos as SVG/WebP.
- No pinch-zoom blocking. Focus rings are visible. Touch targets ≥ 44 px. Colour contrast AA.

---

## 6. Founder & People Imagery Plan

**Candidates found on the current site** (all are magazine scans, so quality is limited):

| Source file | What it shows | Usable size | Use |
|---|---|---|---|
| `images/background/T1.jpeg` (ET, Aug 2026) | Modern portrait in a checked blazer, arms on knee | ≈ 200 × 315 px crop | ✗ Too small. **Need the original** |
| `images/background/ETC.jpeg` | Receiving the ET Excellence 2026 award on stage | 1211 × 1590 | Awards page, timeline 2026 |
| `images/background/Mag1.png` (CIO Insider) | Studio portrait in a dark suit | ≈ 390 × 366 px crop | Small avatar only |
| About-page magazine image | Same as above | small | — |

**[asset] Request from Marami:**
1. **Original high-res photos (≥ 2000 px) of Shylender Tadishetty**, ideally from the ET 2026 shoot. One formal, one candid at the office.
2. Optional: a 30–45 s video message from the founder for the About page.
3. Optional: a signature scan, for the animated signature.
4. Team photos and office photos (reception, team at work, training sessions).
5. Confirmation of the title "Founder & Managing Director" and the spelling (site uses "Tadishetty Shylender", ET uses "Shylender Tadishetty").

**Treatment:** background removed (cutout) for layered parallax, a soft teal duotone grade, grain, and placement in front of an outlined "1992". It's used in: Home S9 · About hero and MD message · Awards (stage photo) · Timeline 2026.

---

## 7. Technical Architecture

### 7.1 Stack
Next.js (latest stable, App Router, React Server Components) · TypeScript · Tailwind CSS v4 (design tokens as CSS variables) · shadcn/ui (Radix) · Motion · GSAP · Lenis · React Three Fiber + drei · lucide-react · React Hook Form + Zod · next-intl (EN/TE, phase 2) · MDX (insights).

### 7.2 Folder structure
```
app/
  layout.tsx · page.tsx (home) · not-found.tsx · sitemap.ts · robots.ts · opengraph-image.tsx
  realex-erp/page.tsx · realex-erp/[module]/page.tsx
  mobile-apps/ · clients/ · about/ · awards/ · contact/ · book-a-demo/
  (legal)/privacy-policy/ · terms/ · disclaimer/ · refund-policy/
  actions/lead.ts                 // server action: validate → email → store
components/
  layout/   Header, MegaMenu, MobileNav, Footer, WhatsAppFab
  sections/ home/*, about/*, product/*  (one file per section)
  motion/   KineticHeading, Reveal, CountUp, Marquee, Magnetic, Spotlight, MaskReveal,
            ScrollStory, StickyTour, HorizontalTimeline, PathDraw, SignalCursor, ...
  three/    PlotField3D (dynamic import, ssr:false)
  ui/       shadcn primitives
content/    modules.ts · suites.ts · clients.ts · apps.ts · awards.ts · timeline.ts
            testimonials.ts · faqs.ts · site.ts (phones, socials, tracking IDs)
lib/        seo.ts (JSON-LD builders) · analytics.ts · utils.ts
public/     images/{brand,founder,clients,apps,awards,product} · videos/
styles/     globals.css (tokens, fonts, grain, utilities)
```

### 7.3 Content model (typed)
- `Module { slug, name, suite, icon, tagline, summary, benefits[3], featureGroups[{title, items[]}], reports[], related[], faqs[] }`
- `Client { name, logo, city?, segment? }` · `App { name, icon, playUrl, iosUrl?, rating? }`
- `Award { title, publication, date, image, summary }` · `TimelineEvent { year, title, body }`
- `Testimonial { quote, name, role, company, photo? }` · `Faq { q, a }`

### 7.4 Forms & leads
Server Action → Zod validation → honeypot + rate limit → **email to info@marami.biz** (Resend/SMTP) → **lead store** (Google Sheet or DB) → success page with a WhatsApp follow-up button → Ads conversion + Meta Lead event. **[decision: lead destination]**

### 7.5 SEO
- Metadata API per page, canonical URLs, dynamic OG images in brand style.
- JSON-LD: Organization, LocalBusiness (address, geo, hours), SoftwareApplication (Realex-ERP + each module), BreadcrumbList, FAQPage.
- `sitemap.ts` + `robots.ts`. Force HTTPS and non-www.
- **301 redirects from the old site:**

| Old | New |
|---|---|
| `/index.html` | `/` |
| `/about-us.html` | `/about` |
| `/products.html` | `/realex-erp` |
| `/Blog.html` | `/awards` |
| `/clients.html` | `/clients` |
| `/contact-us.html` | `/contact` |
| `/enquiry.html` | `/book-a-demo` |
| `/privacypolicy.html` | `/privacy-policy` |
| `/termsandconditions.html` | `/terms` |
| `/Disclaimer.html` | `/disclaimer` |

### 7.6 Analytics
Keep GA4 `G-YRKC1V63N0`, Google Ads `AW-11249104229` (fire on demo/contact success) and Meta Pixel `607102194521042`, all behind a consent banner. Track events for CTA clicks, WhatsApp clicks, phone clicks and layout-demo interaction.

---

## 8. Asset & Information Checklist (from Marami)

| # | Item | Priority |
|---|---|---|
| 1 | Logo vector (AI/SVG/PDF) | **High** |
| 2 | Real Realex-ERP screenshots: dashboard, layout, sales, ledger, reports + mobile app screens | **High** |
| 3 | Founder high-res photos (formal + candid), title and name spelling confirmed | **High** |
| 4 | Official phone numbers: sales, support, WhatsApp (5 different numbers on the site today) | **High** |
| 5 | Verify the stats: 500+ clients, ~80 % TS/AP share, 50+ apps, Google rating | **High** |
| 6 | 6–9 client testimonials (+ permission to use logos with names) | Medium |
| 7 | Client names for all 159 logos (+ city, if possible) | Medium |
| 8 | 2-minute product walkthrough video (or permission for us to record one) | Medium |
| 9 | Team and office photos | Medium |
| 10 | Onboarding process, implementation time, cloud/on-prem, pricing approach | Medium |
| 11 | Permission to name Mr. Maramreddy Narendranath Reddy in the story | Medium |
| 12 | Venture drone photos (with client permission) | Low |
| 13 | Founder signature scan / video message | Low |

---

## 9. Build Phases

| Phase | Scope | Output |
|---|---|---|
| **0 · Plan & brand** | This document + brand board | Approved direction |
| **1 · Foundation** | Next.js setup, tokens, fonts, Header/MegaMenu/Footer, motion primitives, content files | Running skeleton |
| **2 · Home** | All 17 home sections with animations (placeholder screenshots until real ones arrive) | Full animated home |
| **3 · Product** | `/realex-erp` + 14 module pages from `modules.ts` | Product section |
| **4 · Company** | About (story + founder), Mobile Apps, Clients, Awards | Company pages |
| **5 · Conversion & SEO** | Contact, Book-a-demo, server actions, analytics, JSON-LD, sitemap, redirects, legal | Launch-ready |
| **6 · QA & launch** | Lighthouse, accessibility, cross-device, reduced motion, content proofreading, DNS cut-over | Live site |
| **Later** | Telugu version, Insights blog, Careers, "Ask Realex" AI assistant | Growth |

---

## 10. Open Decisions
1. **Hosting:** Vercel (recommended, full Next.js features) or GoDaddy static export.
2. **Lead destination:** email only / email + Google Sheet / Realex CRM.
3. **Telugu toggle:** in phase 1 or later.
4. **Hero headline:** _"The operating system for real estate companies."_ (recommended) or _"Run your entire real estate business in real time."_
5. **Founder section wording + naming the chairman** in the story.

---

## 11. Revision 2 (13 Dec 2026): home page design pass

Changes asked for after the first build:

- **Hero concept.** The 3D plot field with multi-coloured plots is gone. The hero now shows the *Marami service engine*: Realex-ERP is a 3D core in the centre, and six services sit around it (CRM, Digital layout, Associate app, Collections, Commissions, Registration). One sample plot sale moves from enquiry to sale deed. Each step lights its service, sends a packet into the core, and fills the progress ring. A live line underneath says what just happened. Hover or tap a service to jump to its step.
- **One hue only.** Every status visual uses cyan → teal tones (`lib/plots.ts`). There is no green, amber or red status colour anywhere. The logo red appears only as the small blinking "live" dot.
- **No dark text on blue.** Solid buttons and filled states use `--color-action` (#00809a) with white text, which meets 4.5:1 contrast. The stats band is deep teal with white figures.
- **Typography.** Inter Tight (headings, figures) and Inter (text) replace Funnel Display, Funnel Sans and Newsreader. Hero size is reduced to `clamp(2.3rem, 4.5vw, 4rem)`. No mono or serif faces.

### Section look & motion (current build → next polish)

| Section | Look | Motion now | Next polish |
|---|---|---|---|
| Hero | Dark, copy left, service engine right (stacked on phones) | Word-by-word headline rise; engine cycles a 6-step sale every 2.6 s; 3D core pulses on each event; ring fills; packets travel along spokes | Optional short "play the journey" control; real Realex screen inside the event line |
| Trust marquee | Client logos on white cards | Two opposite marquees | Pause on hover |
| Concept | White, sticky visual on desktop | Step text dims/brightens with scroll; visual cross-fades; plots get booked live; phone toggles a booking | Scroll-scrubbed transitions between the three visuals |
| Stats | Deep-teal band, white figures | Count-up on view | Thin progress line under each figure |
| Platform | Dark bento grid (rail on phones) | Funnel bars grow, plots shimmer, chart line draws, toggles slide in | Card tilt on pointer for desktop only |
| Digital layout | White, interactive SVG map | Plots wave in; filter dims non-matching plots; tooltip on hover/tap | Animated "booking" demo on idle |
| Founder | Dark profile, quote, journey, values | Portrait clip reveal + parallax; quote words light up with scroll; pinned horizontal journey; product orbit | Real high-res portrait; short video quote if Marami provides one |
| Apps | White, three phones | Phones fan out on scroll | Screen content auto-scrolls |
| Awards | Dark, tilt cards | Pointer tilt + glare | Lightbox on click |
| Why / FAQ / Contact | White / white / dark | Staggered reveals, accordion height, onboarding line draws | Contact form once lead destination is decided |
| Platform · all modules | Dark hairline grid of 14 modules + "talk to our team" cell; phones show 6 then "Show all" | Staggered rise; icon tile turns solid on hover | Each tile links to its module page once built |
| Footer | Light, so the original logo sits on white; ends with the logo lettering "Marami / InfoTech Limited" set large in Saira (closest Google font to the logo's Eurostile-style letters), logo teal #005a6b | Top rule draws in; columns stagger; each letter of "Marami" rises from a mask, "InfoTech Limited" slides in; slight scroll parallax; letters lift on hover; underline links; back-to-top | Replace Saira with the logo's actual font if Marami has the source file |
