/** Shared quote-form rules, used by the client form and the /api/quote route. */

export type QuoteFields = {
  firstName: string;
  lastName: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  message: string;
};

export type FieldErrors = Partial<Record<keyof QuoteFields, string>>;

const LIMITS: Record<keyof QuoteFields, number> = {
  firstName: 80,
  lastName: 80,
  company: 160,
  email: 200,
  phone: 40,
  country: 80,
  message: 5000,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function readFields(fd: FormData): QuoteFields {
  const s = (k: string) => String(fd.get(k) ?? "").trim();
  return {
    firstName: s("firstName"),
    lastName: s("lastName"),
    company: s("company"),
    email: s("email"),
    phone: s("phone"),
    country: s("country"),
    message: s("message"),
  };
}

export function validate(f: QuoteFields): FieldErrors {
  const e: FieldErrors = {};
  if (!f.firstName) e.firstName = "Please enter your name.";
  if (!f.lastName) e.lastName = "Please enter your surname.";
  if (!f.email) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(f.email)) e.email = "Please enter a valid email address, e.g. name@company.com.";
  if (f.phone && !/^[+()\d\s.-]{6,}$/.test(f.phone)) e.phone = "Please enter a valid phone number.";
  if (!f.country) e.country = "Please tell us which country we'll ship to.";
  if (!f.message) e.message = "Please add a message or question.";

  for (const [k, max] of Object.entries(LIMITS) as [keyof QuoteFields, number][]) {
    if (f[k].length > max && !e[k]) e[k] = `Please keep this under ${max} characters.`;
  }
  return e;
}
