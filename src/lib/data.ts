// ─────────────────────────────────────────────────────────────
// Salesgear — site content
// Positioning: new channel partner working on direct builder
// mandates. 4 projects delivered across Wagholi & NIBM, Pune.
//
// ⚠️ VERIFY BEFORE LAUNCH: configs, price bands, sq ft, and which
// project sits in which locality are PLACEHOLDERS marked "TODO".
// Testimonials are placeholders — replace with real client quotes.
// ─────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "For Builders", href: "#partner" },
  { label: "Contact", href: "#contact" },
];

// Hero search dropdown — only where Salesgear actually operates
export const LOCATIONS = ["Wagholi", "NIBM", "Kharadi", "Pune"];

export const PROPERTY_TYPES = [
  "Apartment",
  "New Launch",
  "Ready Possession",
  "Commercial",
];

// Six-tile grid — reframed as "ways to buy" instead of fake
// listing counts a new company can't back up.
// Replaced Unsplash URLs with local AVIF images.
export const CATEGORIES = [
  {
    title: "1, 2 & 3 BHK Apartments", // Updated from "2 & 3 BHK Apartments"
    count: "Explore",
    image: "/images/hero1.avif",
  },
  {
    title: "New Launches",
    count: "Pre-launch pricing",
    image: "/images/hero2.avif",
  },
  {
    title: "Ready Possession",
    count: "Move in now",
    image: "/images/hero3.avif",
  },
  {
    title: "Wagholi Projects",
    count: "East Pune corridor",
    image: "/images/hero4.avif",
  },
  {
    title: "NIBM Projects",
    count: "South Pune corridor",
    image: "/images/hero1.avif",
  },
  {
    title: "Commercial Spaces",
    count: "Shops & offices",
    image: "/images/hero2.avif",
  },
];

// Honest numbers for a new firm — update as you close more.
// TODO: replace unit count with your real sold figure.
export const STATS = [
  { value: 4, suffix: "", label: "Projects Delivered" },
  { value: 2, suffix: "", label: "Pune Micro-Markets" },
  { value: 200, suffix: "+", label: "Units Sold" },
  { value: 100, suffix: "%", label: "Direct Builder Mandates" },
];

// Repositioned: Salesgear IS the channel partner.
// Card 1 → home buyers, Card 2 → builders, Card 3 → advisory.
export const SERVICES = [
  {
    title: "Home Buying, Direct From Builders",
    body: "We sell only mandate inventory — apartments priced directly by the builder, with no broker markup. Site visits, negotiation, loan help, and paperwork handled end to end.",
    cta: "Explore Projects",
  },
  {
    title: "Sales Mandates for Builders",
    body: "Hand us your project's sales. We bring performance marketing, a trained closing team, and weekly reporting — proven across four delivered projects in Wagholi and NIBM.",
    cta: "Partner With Us",
  },
  {
    title: "Buyer Advisory & Loan Desk",
    body: "Not sure which config or corridor fits your budget? We compare options honestly — including projects we don't sell — and get your home loan sanctioned fast.",
    cta: "Get Free Advice",
  },
];

// Delivered portfolio — the 4 real projects.
// TODO: verify locality split, configs, areas, and price bands.
// beds/baths/area feed the icon row in FeaturedProperties.tsx.
// Mapped cleanly to hero1.avif -> hero4.avif.
export const PROPERTIES = [
  {
    name: "The 5 Elements",
    location: "Wagholi, Pune",
    config: "1, 2 & 3 BHK Apartments", // Updated from "2 & 3 BHK Apartments"
    beds: "1 - 3", // Updated to reflect the range for UI display
    baths: 2,
    area: "TBD sq ft",
    price: "Sold via Salesgear",
    tag: "Delivered",
    image: "/images/hero1.avif",
  },
  {
    name: "T5E Apex",
    location: "Wagholi, Pune",
    config: "1, 2 & 3 BHK Apartments", // Updated from "2 & 3 BHK Apartments"
    beds: "1 - 3", // Updated to reflect the range for UI display
    baths: 2,
    area: "TBD sq ft",
    price: "Sold via Salesgear",
    tag: "Delivered",
    image: "/images/hero2.avif",
  },
  {
    name: "Siddhivinayak Vishwa",
    location: "NIBM, Pune", // TODO: confirm locality
    config: "1, 2 & 3 BHK Apartments", // Updated from "2 & 3 BHK Apartments"
    beds: "1 - 3", // Updated to reflect the range for UI display
    baths: 2,
    area: "TBD sq ft",
    price: "Sold via Salesgear",
    tag: "Delivered",
    image: "/images/hero3.avif",
  },
  {
    name: "Siddhivinayak Chaitanya",
    location: "NIBM, Pune", // TODO: confirm locality
    config: "1, 2 & 3 BHK Apartments", // Updated from "2 & 3 BHK Apartments"
    beds: "1 - 3", // Updated to reflect the range for UI display
    baths: 2,
    area: "TBD sq ft",
    price: "Sold via Salesgear",
    tag: "Delivered",
    image: "/images/hero4.avif",
  },
];

// Dark "add-ons" grid — split between what buyers get and what
// builders get from working with a mandate partner.
export const FACILITIES = [
  {
    title: "Direct Builder Pricing",
    body: "Mandate partnerships mean you buy at the builder's rate card — no broker markup, and launch offers passed straight to you.",
  },
  {
    title: "Delivered Track Record",
    body: "Four projects sold and handed over across Wagholi and NIBM — we recommend from experience, not brochures.",
  },
  {
    title: "RERA-Verified Projects",
    body: "Every project we take on is RERA-registered with sanctioned plans, checked before a single ad goes live.",
  },
  {
    title: "Performance Marketing Engine",
    body: "For builders: Meta and Google campaigns, lead qualification, and a closing team — reported to you weekly.",
  },
  {
    title: "Site Visit to Registration",
    body: "One point of contact walks you from first visit through booking, agreement, and registration day.",
  },
  {
    title: "Home Loan Assistance",
    body: "Our loan desk compares banks, preps your file, and chases the sanction so possession isn't delayed by paperwork.",
  },
];

// Only the two corridors Salesgear actually works.
// Replaced Unsplash URLs with local AVIF images.
export const NEIGHBORHOODS = [
  {
    name: "Wagholi",
    count: "2 projects delivered",
    image: "/images/hero4.avif",
  },
  {
    name: "NIBM",
    count: "2 projects delivered",
    image: "/images/hero3.avif",
  },
];

// ⚠️ PLACEHOLDERS — publishing invented reviews as real ones can
// backfire badly (and violates ad norms). Collect 3–5 genuine
// quotes from buyers of the four delivered projects and swap in.
export const TESTIMONIALS = [
  {
    name: "Placeholder — Buyer 1",
    role: "Homeowner, Wagholi (replace with real review)",
    quote:
      "Replace this with a genuine quote from a buyer in The 5 Elements or T5E Apex — ask about the site visit, pricing honesty, and handover experience.",
  },
  {
    name: "Placeholder — Buyer 2",
    role: "Homeowner, NIBM (replace with real review)",
    quote:
      "Replace this with a genuine quote from a Siddhivinayak buyer — paperwork support and loan help make strong review themes.",
  },
  {
    name: "Placeholder — Builder",
    role: "Builder partner (replace with real quote)",
    quote:
      "A short quote from one of your builder clients about sales velocity or reporting quality is worth more than ten buyer reviews on the mandate side.",
  },
];

// TODO: replace with real coverage when you get it, or hide the
// Press section in app/page.tsx until then — fake press names on
// a new company are easy to catch and hurt trust.
export const PRESS = [
  "Add real press coverage",
  "or remove this section",
];

export const FOOTER_BLURB =
  "Salesgear is a Pune channel partner working on direct builder mandates — managing sales, marketing, and buyer experience for residential projects across Wagholi and NIBM.";