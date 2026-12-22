/**
 * Single source of truth for company details used across the site.
 * Content comes from Rocoflex_Company_Profile.pdf and the business card image.
 */

/** Used for every mailto: link. */
export const EMAIL = "info@rocoflexusa.com";

export const COMPANY = {
  name: "Rocoflex",
  legalName: "Rocoflex LLC",
  formerName: "Rocoflex (Pvt) Ltd",
  fullName: "Rocoflex Design Studio",
  tagline: "Graphic Design | Packaging | Promotional Merchandise",
  founded: 2004,
  foundedIn: "Harare, Zimbabwe",
  contactPerson: "Mini Katiyo",
  contactRole: "Creative Director",
} as const;

export const ADDRESS = {
  street: "15513 Northcreek Road",
  city: "Fort Worth",
  region: "Texas",
  postalCode: "76177",
  country: "USA",
} as const;

export const PHONE = {
  display: "+1 (682) 324-8770",
  href: "tel:+16823248770",
} as const;

/** Client request: never name suppliers or sourcing partners anywhere on the site or in the PDFs. */
export const SOURCING = {
  title: "Global Sourcing & Fulfillment",
  line: "Global sourcing & international shipping",
  text: "An established international sourcing network lets us brand and deliver merchandise reliably, at any scale, with fulfillment and shipping worldwide.",
} as const;
export const SHIPPING_LINE = "We ship internationally.";

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/company-profile", label: "Company Profile" },
  { href: "/gallery", label: "Gallery" },
  { href: "/downloads", label: "Downloads" },
  { href: "/request-a-quote", label: "Request a Quote" },
] as const;

export const SERVICES = [
  {
    title: "Graphic design",
    text: "Creative design that gives brands a clear and recognizable identity.",
  },
  {
    title: "Packaging",
    text: "Packaging design that presents products with purpose and appeal.",
  },
  {
    title: "Corporate wear",
    text: "Branded apparel that helps teams represent their organization with pride.",
  },
  {
    title: "Corporate gifts & promotional merchandise",
    text: "Branded items for clients, staff, events and campaigns.",
  },
] as const;

/** Short list of headline clients (home, about). */
export const CLIENTS = [
  "Food and Agriculture Organization of the United Nations (FAO)",
  "Delta Beverages",
  "The Coca-Cola Company",
  "Spar",
] as const;

/** Full client list, grouped by sector, as in the company profile PDF. */
export const CLIENT_GROUPS = [
  {
    title: "International organizations & foundations",
    clients: [
      { name: "Food & Agriculture Organization of the UN (FAO)", work: "OPC materials & malaria program communications" },
      { name: "UNESCO", work: "HIV & AIDS program materials" },
      { name: "United Nations Development Programme (UNDP)", work: "Custom promotional merchandise" },
      { name: "Friedrich Naumann Foundation", work: "Branded communications & materials" },
    ],
  },
  {
    title: "Beverage, food & consumer packaging",
    clients: [
      { name: "Delta Beverages", work: "Packaging design for Mr. Juicy (RTD) & Mahewu" },
      { name: "Somerby's", work: "Bottled water & Marks & Spencer export packaging" },
      { name: "Softex", work: "Full range of tissue product packaging" },
      { name: "H.I.T", work: "Corporate logo & soy product range packaging" },
      { name: "Pemcol", work: "Logo design & retail packaging" },
      { name: "Mama's", work: "Product packaging design" },
      { name: "Spotless", work: "Logo design & household product packaging" },
      { name: "Spread Valley", work: "Corporate logo design" },
    ],
  },
  {
    title: "Corporate, hospitality, retail & logistics",
    clients: [
      { name: "The Coca-Cola Company", work: "Custom promotional merchandise" },
      { name: "Cargill", work: "Corporate & promotional merchandise" },
      { name: "Meikles Hotel", work: "Branded hospitality & promotional merchandise" },
      { name: "Stanbic Bank", work: "Corporate branding & promotional support" },
      { name: "Pioneer Transport", work: "Branded corporate & fleet merchandise" },
      { name: "Swift", work: "Corporate & promotional merchandise" },
      { name: "Megapak", work: "Branded promotional merchandise" },
      { name: "Pelhams", work: "Branded retail & promotional merchandise" },
      { name: "Spar", work: "Retail branding & promotional support" },
      { name: "Jaggers", work: "Logo design & retail packaging" },
    ],
  },
  {
    title: "Educational institutions",
    clients: [
      { name: "St. John's College", work: "Custom school & event merchandise" },
      { name: "Chisipite Senior School", work: "Custom school & event merchandise" },
      { name: "Bishopslea Preparatory School", work: "Custom school & event merchandise" },
      { name: "Hellenic School", work: "Branded fleeces & lanyards" },
    ],
  },
] as const;

export const WHY = [
  {
    title: "Proven experience",
    text: "Over 20 years in business, led by a Creative Director whose design career began in 1992.",
  },
  {
    title: "End-to-end execution",
    text: "Graphic design, packaging, apparel and promotional merchandise managed seamlessly by one studio.",
  },
  {
    title: "Global reach, local base",
    text: "Headquartered in Fort Worth, Texas, with international sourcing and worldwide shipping.",
  },
] as const;

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
