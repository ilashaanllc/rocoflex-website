/**
 * Single source of truth for company details used across the site.
 * Content comes from Rocoflex_Company_Profile.pdf and the business card image.
 */

// TODO: PLACEHOLDER. No email address appears in any source file.
// Replace with the real company email before launch; it is used for every mailto: link.
export const EMAIL = "info@rocoflex.com";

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

export const PARTNER_LINE = "Proudly partnered with Amrod, South Africa.";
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
    text: "Creative design that gives brands a clear and recognisable identity.",
  },
  {
    title: "Packaging",
    text: "Packaging design that presents products with purpose and appeal.",
  },
  {
    title: "Corporate wear",
    text: "Branded apparel that helps teams represent their organisation with pride.",
  },
  {
    title: "Corporate gifts & promotional merchandise",
    text: "Branded items for clients, staff, events and campaigns.",
  },
] as const;

export const CLIENTS = [
  "Food and Agriculture Organization of the United Nations (FAO)",
  "Amrod",
  "Mr. Juicy",
  "Spar",
] as const;

export const WHY = [
  {
    title: "Experience",
    text: "More than 20 years in business, led by a founder whose design consulting career began in 1992.",
  },
  {
    title: "Integrated services",
    text: "Design, packaging, apparel and merchandise from one studio.",
  },
  {
    title: "International reach",
    text: "A US base with continued service to international clients.",
  },
] as const;

export function siteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}
