/** Shared quote-form rules, used by the client form and the /api/quote route. */

// Vercel Functions accept request bodies up to 4.5 MB in total, so the
// attachment is capped at 4 MB to leave room for the rest of the form.
export const MAX_FILE_BYTES = 4 * 1024 * 1024;
export const ACCEPTED_FILES = ".pdf,.png,.jpg,.jpeg,.svg,.ai,.eps,.zip";
const ACCEPTED_EXT = ACCEPTED_FILES.split(",");

export const COLLECTION_OPTIONS = [
  { value: "alex-varga", label: "Alex Varga" },
  { value: "andy-cartwright", label: "Andy Cartwright" },
  { value: "colour-pop", label: "Colour POP" },
  { value: "milestone", label: "Milestone" },
  { value: "other", label: "Other" },
] as const;

export type QuoteFields = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  collections: string[];
  product: string;
  quantity: string;
  deliveryDate: string;
  branding: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof QuoteFields | "attachment", string>>;

const LIMITS: Partial<Record<keyof QuoteFields, number>> = {
  fullName: 120,
  company: 160,
  email: 200,
  phone: 40,
  country: 80,
  product: 200,
  quantity: 40,
  message: 5000,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function readFields(fd: FormData): QuoteFields {
  const s = (k: string) => String(fd.get(k) ?? "").trim();
  return {
    fullName: s("fullName"),
    company: s("company"),
    email: s("email"),
    phone: s("phone"),
    country: s("country"),
    collections: fd.getAll("collections").map(String),
    product: s("product"),
    quantity: s("quantity"),
    deliveryDate: s("deliveryDate"),
    branding: s("branding"),
    message: s("message"),
  };
}

export function validate(f: QuoteFields, file?: { name: string; size: number } | null): FieldErrors {
  const e: FieldErrors = {};
  if (!f.fullName) e.fullName = "Please enter your full name.";
  if (!f.email) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(f.email)) e.email = "Please enter a valid email address, e.g. name@company.com.";
  if (!f.country) e.country = "Please tell us which country we'll ship to.";
  if (!f.message) e.message = "Please add a message or question.";
  if (f.phone && !/^[+()\d\s.-]{6,}$/.test(f.phone)) e.phone = "Please enter a valid phone number.";
  if (f.quantity && !/^\d[\d,\s]*$/.test(f.quantity)) e.quantity = "Please enter a number.";
  if (f.deliveryDate && !/^\d{4}-\d{2}-\d{2}$/.test(f.deliveryDate)) e.deliveryDate = "Please choose a valid date.";
  if (f.branding && !["yes", "no"].includes(f.branding)) e.branding = "Please choose yes or no.";
  const allowed = COLLECTION_OPTIONS.map((o) => o.value as string);
  if (f.collections.some((c) => !allowed.includes(c))) e.collections = "Please choose from the list.";

  for (const [k, max] of Object.entries(LIMITS) as [keyof QuoteFields, number][]) {
    const v = f[k];
    if (typeof v === "string" && v.length > max && !e[k]) e[k] = `Please keep this under ${max} characters.`;
  }

  if (file && file.size > 0) {
    const ext = "." + (file.name.split(".").pop() ?? "").toLowerCase();
    if (file.size > MAX_FILE_BYTES) e.attachment = "The file is larger than 4 MB. Please send a smaller file, or email it to us.";
    else if (!ACCEPTED_EXT.includes(ext)) e.attachment = "Please attach a PDF, PNG, JPG, SVG, AI, EPS or ZIP file.";
  }
  return e;
}
