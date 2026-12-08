import { ADDRESS, COMPANY, EMAIL, PHONE } from "@/lib/site";

/** Address, phone and email. Used in the footer, About and Request a Quote pages. */
export function ContactDetails({
  showPerson = false,
  className = "",
}: {
  showPerson?: boolean;
  className?: string;
}) {
  return (
    <address className={`not-italic leading-relaxed ${className}`}>
      {showPerson && (
        <p className="mb-3">
          <span className="block font-medium text-ink">{COMPANY.contactPerson}</span>
          <span className="text-ink-soft">{COMPANY.contactRole}</span>
        </p>
      )}
      <p>
        {COMPANY.legalName}
        <br />
        {ADDRESS.street}
        <br />
        {ADDRESS.city}, {ADDRESS.region} {ADDRESS.postalCode}, {ADDRESS.country}
      </p>
      <p className="mt-3 flex flex-col gap-1">
        <a href={PHONE.href} className="link w-fit">
          {PHONE.display}
        </a>
        <a href={`mailto:${EMAIL}`} className="link w-fit">
          {EMAIL}
        </a>
      </p>
    </address>
  );
}
