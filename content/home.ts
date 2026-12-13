/**
 * Homepage copy. Facts come from marami.biz, the CIO Insider (2020) interview
 * and The Economic Times feature (18 Aug 2026). Items marked VERIFY need
 * confirmation from Marami before launch.
 */

/**
 * Hero "service engine": one plot sale travelling through every Marami service.
 * Sample data for illustration only.
 */
export const heroJourney = [
  {
    key: "crm",
    service: "CRM",
    idle: "Enquiries & follow-ups",
    step: "Enquiry",
    title: "New enquiry from Ravi Kumar",
    meta: "Assigned to a telecaller · follow-up set",
  },
  {
    key: "layout",
    service: "Digital layout",
    idle: "Live plot inventory",
    step: "Site visit",
    title: "Plot B-117 held for a site visit",
    meta: "Sri Sai Township · 200 sq.yd · East facing",
  },
  {
    key: "app",
    service: "Associate app",
    idle: "Your team in the field",
    step: "Booking",
    title: "B-117 booked from the associate app",
    meta: "Booking approved by the office",
  },
  {
    key: "pay",
    service: "Collections",
    idle: "Receipts & cheques",
    step: "Payment",
    title: "Advance of ₹2,00,000 received",
    meta: "Receipt issued · posted to accounts",
  },
  {
    key: "commission",
    service: "Commissions",
    idle: "Associate payouts",
    step: "Commission",
    title: "Team commission of ₹42,300 calculated",
    meta: "Shared across the associate team automatically",
  },
  {
    key: "deed",
    service: "Registration",
    idle: "Documents & deeds",
    step: "Registration",
    title: "Sale deed registered",
    meta: "Documents filed · customer notified",
  },
] as const;

export const heroJourneyDone = {
  title: "One sale. Six teams. Nothing typed twice.",
  meta: "Every step above updated Realex the moment it happened",
} as const;

export const clientLogos = Array.from({ length: 41 }, (_, i) => {
  const n = i + 1;
  const ext = n === 38 || n === 40 || n === 41 ? "png" : "jpg";
  return `/clients/${n}.${ext}`;
});

export const conceptSteps = [
  {
    key: "launch",
    kicker: "Step 1",
    title: "You launch a venture",
    body: "Draw your layout once. Every plot gets its number, size, facing and price, and goes live for your entire team.",
    points: ["Digital venture layout", "Plot pricing & facing", "Multiple ventures"],
  },
  {
    key: "sell",
    kicker: "Step 2",
    title: "Your team sells, from anywhere",
    body: "Associates show vacant plots, request site visits and book plots from the Marami app, while telecallers follow up every enquiry.",
    points: ["Associate mobile app", "Site-visit approvals", "Telecaller follow-ups"],
  },
  {
    key: "run",
    kicker: "Step 3",
    title: "Realex runs the rest",
    body: "Payments, cheques, commissions, accounts, registrations and reports update themselves, live, for every venture.",
    points: ["Team-wise commissions", "Accounts & TDS", "Live reports"],
  },
] as const;

export const stats = [
  { value: 30, prefix: "", suffix: "+", label: "years of real estate software, since 1992" },
  { value: 500, prefix: "", suffix: "+", label: "real estate companies served" },
  // VERIFY: from the 2020 CIO Insider interview.
  { value: 80, prefix: "~", suffix: "%", label: "of plot-sales companies in Telangana & AP run on Realex" },
  { value: 50, prefix: "", suffix: "+", label: "branded mobile apps live on Google Play" },
  { value: 14, prefix: "", suffix: "", label: "connected modules in one platform" },
] as const;

export const suites = [
  {
    key: "sales",
    title: "Sales & CRM",
    body: "Every enquiry, booking, payment and associate commission, from first call to registration.",
    modules: ["Real Estate Sales", "CRM", "Telemarketing"],
  },
  {
    key: "layout",
    title: "Digital Layout",
    body: "Colour-coded venture layouts linked to live bookings and payments.",
    modules: ["Interactive layouts", "Vacant plot sharing"],
  },
  {
    key: "finance",
    title: "Finance & Accounts",
    body: "Ledgers, cost centres, TDS and automatic bank reconciliation, built for real estate.",
    modules: ["Finance", "Cheque Writing", "Asset Management"],
  },
  {
    key: "land",
    title: "Land & Projects",
    body: "Land deals, approvals, documents, construction and property updates, venture by venture.",
    modules: ["Estates", "Construction", "Property Management"],
  },
  {
    key: "ops",
    title: "People & Operations",
    body: "Payroll, inventory and role-based security for the whole company.",
    modules: ["HR & Payroll", "Material Management", "Admin & Security"],
  },
  {
    key: "mobile",
    title: "Mobile App",
    body: "Associates, employees and customers get the power of Realex in their pocket.",
    modules: ["Android", "iOS", "Your branding"],
  },
] as const;

export const founderPrinciples = [
  {
    title: "Build exactly what's needed",
    body: "In 1992 a real estate client asked for features no accounting package had. We promised to deliver every one. That promise became Realex.",
  },
  {
    title: "Customers for life",
    body: "Our first real estate customer from 1992 still runs on Realex today.",
  },
  {
    title: "Grown by word of mouth",
    body: "Happy clients referred us to other developers. Marami grew on their trust, not on advertising.",
  },
  {
    title: "A team that stays",
    body: "Many of our engineers have built Realex alongside the founder for more than 15 years.",
  },
] as const;

export const founderChapters = [
  {
    year: "1991",
    title: "Three friends. ₹10,000 each.",
    body: "Three NIIT friends pooled ₹10,000 each and started Exnora Infosys in Hyderabad. Their first product was FINEX, a financial accounting software.",
    visual: "money",
  },
  {
    year: "1992",
    title: "One client. One promise.",
    body: "A real estate company needed accounting that understood plots, agents and instalments. The team promised to build exactly that. The result was named REALEX, and that client sent many more.",
    visual: "realex",
  },
  {
    year: "2002",
    title: "Standing alone, and trusted.",
    body: "When his partners moved on, his very first real estate client believed in him enough to hand over his own company, Marami Infotech Limited, with its infrastructure and rights.",
    visual: "company",
  },
  {
    year: "2020",
    title: "Recognised nationally.",
    body: "CIO Insider named Marami among the 10 Most Recommended Real Estate Technology Solution Providers in India.",
    visual: "cio",
  },
  {
    year: "2026",
    title: "Excellence in Software Product Development.",
    body: "The Economic Times honoured Marami at ET Excellence Telangana 2026, and featured its story of driving digital transformation in real estate.",
    visual: "award",
  },
  {
    year: "Next",
    title: "Pan-India, and beyond plots.",
    body: "New value-added products, support for start-ups, and taking Realex to real estate companies across India.",
    visual: "next",
  },
] as const;

export const appFeatures = [
  "Digital venture layout",
  "Vacant plot list",
  "Plot booking request",
  "Site-visit approvals",
  "Day collections",
  "Associate commissions",
  "Member ledger",
  "Brochures & greetings",
] as const;

// Branded client apps Marami publishes on Google Play (from marami.biz).
export const clientApps = [
  "Harivillu Homes",
  "Hasini Estates",
  "NRI Projects",
  "Sri SiddiVinayaka Developers",
  "SAN Group",
  "Sunrise Infra Properties",
  "Landmark Group",
  "Prakash Group",
  "Real Vision Group",
  "Sree Shubhada",
  "Sampangi Reality",
  "Surakshaa Infra Projects",
  "Wealth Infra Developers",
  "SBM Infra India",
  "Virtusa Life Spaces",
  "Anjana Estate Builders",
  "Maa Bhoomi Infra Developers",
  "Aalayam Realty",
  "Manam Group",
  "Southpride Realty",
  "Pragati Green Living",
  "Goda Krishna Estates",
] as const;

export const awards = [
  {
    key: "et-cert",
    img: "/awards/et-excellence-2026.jpg",
    w: 800,
    h: 1050,
    title: "ET Excellence Telangana 2026",
    by: "The Economic Times · Times of India group",
    note: "Excellence in Software Product Development",
  },
  {
    key: "et-stage",
    img: "/awards/et-award-stage.jpg",
    w: 800,
    h: 1050,
    title: "On stage at ET Excellence",
    by: "Hyderabad · 2026",
    note: "Shylender Tadishetty receives the award for Marami",
  },
  {
    key: "et-feature",
    img: "/awards/et-feature-2026.jpg",
    w: 328,
    h: 640,
    title: "Featured in The Economic Times",
    by: "18 August 2026",
    note: "“Driving digital transformation in real estate”",
  },
  {
    key: "cio",
    img: "/awards/cio-insider-2020.jpg",
    w: 1000,
    h: 500,
    title: "CIO Insider Top 10",
    by: "2020",
    note: "Most Recommended Real Estate Technology Solution Providers",
  },
] as const;

export const reasons = [
  { icon: "building", title: "Built only for real estate", body: "Three decades of plot-sales know-how, built into every screen." },
  { icon: "heart", title: "Customers for life", body: "Our first customer from 1992 is still with us. That's our benchmark." },
  { icon: "layers", title: "Everything connected", body: "Sales, layouts, accounts, payroll and apps share one live database." },
  { icon: "users", title: "Your workflow, your rules", body: "Multiple commission structures, payment plans, letters and formats." },
  { icon: "shield", title: "Secure by design", body: "Menu and button-level permissions, data locking and time-based access." },
  { icon: "map", title: "Made in Hyderabad", body: "A local team that understands how Telugu-state ventures really sell." },
] as const;

// VERIFY the onboarding process with Marami.
export const onboarding = [
  { title: "Free demo", body: "See Realex with a sample venture, tailored to how you sell." },
  { title: "Requirement study", body: "We map your ventures, commission structures and reports." },
  { title: "Setup & training", body: "Your layouts, users and formats are configured; your team is trained." },
  { title: "Go live & grow", body: "Ongoing support as you add ventures, modules and apps." },
] as const;

export const faqs = [
  {
    q: "What is Realex-ERP?",
    a: "Realex-ERP is Marami's complete software for real estate companies. It brings plot sales, associates and commissions, digital layouts, CRM, accounts, payroll, inventory and mobile apps into one connected platform.",
  },
  {
    q: "Is it only for open-plot companies?",
    a: "Realex is specially designed for open-plot sales companies. Its Construction module adds budgeting, loan approvals and progress tracking for villas and apartments.",
  },
  {
    q: "Can it handle multiple ventures and commission structures?",
    a: "Yes. Realex supports multiple ventures, multiple commission structures, individual and team-wise commissions, incentives and TDS.",
  },
  {
    q: "Do associates and customers get a mobile app?",
    a: "Yes. Associates, employees and guests can use Android and iOS apps for vacant plots, bookings, site visits, collections and ledgers. More than 50 developers run their own branded app.",
  },
  {
    q: "Who uses Realex?",
    a: "More than 500 real estate companies, from small developers to large groups, mainly across Telangana and Andhra Pradesh.",
  },
  {
    q: "How do I get a demo?",
    a: "Call or WhatsApp our Secunderabad office, or email info@marami.biz. We'll walk you through Realex using a sample venture.",
  },
] as const;

/**
 * Realex-ERP modules for the home page grid. Descriptions are condensed from
 * the module pages on the current marami.biz products page.
 */
export const modules = [
  { key: "sales", name: "Real Estate Sales", body: "Bookings, customers, associates and collections across every venture, with multiple commission structures." },
  { key: "finance", name: "Finance", body: "Full accounting with a multi-level ledger tree, cost centres, online vouchers and TDS." },
  { key: "layout", name: "Digital Layout", body: "Your venture layout on screen, every plot linked to its booking, payments and enquiries." },
  { key: "crm", name: "CRM", body: "Enquiries, customer history and post-sales follow-ups in one place, with greetings on special days." },
  { key: "telemarketing", name: "Telemarketing", body: "Telecallers work assigned call lists, log comments and turn calls into site visits." },
  { key: "estates", name: "Estates", body: "Land purchases, landlords, agreements and payment schedules for your land and legal team." },
  { key: "hr", name: "HR & Payroll", body: "Employees from joining to exit, with attendance, salaries and department-wise reports." },
  { key: "cheque", name: "Cheque Writing", body: "Print cheques straight from the system, prevent misuse and track every cheque by date." },
  { key: "property", name: "Property Management", body: "Keep each customer's property record current, so they always know where things stand." },
  { key: "construction", name: "Construction", body: "Villa and flat budgets, costing, loan schedules, drawings and specifications." },
  { key: "material", name: "Material Management", body: "Purchases, indents between departments, stock levels and material planning." },
  { key: "asset", name: "Asset Management", body: "Track the properties and assets you hold, and the value and returns they bring." },
  { key: "admin", name: "Admin & Security", body: "Users, company settings, and permissions down to individual menus and buttons." },
  { key: "mobile", name: "Mobile Apps", body: "Associate, employee and guest apps for layouts, vacant plots, bookings and collections." },
] as const;
