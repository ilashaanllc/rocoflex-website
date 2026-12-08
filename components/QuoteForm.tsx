"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import {
  ACCEPTED_FILES,
  COLLECTION_OPTIONS,
  readFields,
  validate,
  type FieldErrors,
} from "@/lib/quote";

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "success" } | { kind: "error"; message: string };

export function QuoteForm() {
  const uid = useId();
  const id = (name: string) => `${uid}-${name}`;
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function focusFirstError(errs: FieldErrors) {
    const first = Object.keys(errs)[0];
    if (!first) return;
    const el = formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`);
    el?.focus();
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status.kind === "sending") return;
    const fd = new FormData(e.currentTarget);
    const file = fd.get("attachment");
    const errs = validate(readFields(fd), file instanceof File ? file : null);
    setErrors(errs);
    if (Object.keys(errs).length) {
      setStatus({ kind: "error", message: "Please check the highlighted fields." });
      focusFirstError(errs);
      return;
    }

    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };
      if (res.ok && data.ok) {
        formRef.current?.reset();
        setErrors({});
        setStatus({ kind: "success" });
        return;
      }
      if (data.errors) {
        setErrors(data.errors);
        focusFirstError(data.errors);
      }
      setStatus({
        kind: "error",
        message:
          data.message ??
          (res.status === 413
            ? "Your attachment is too large. Please send a file under 4 MB."
            : "Something went wrong. Please try again."),
      });
    } catch {
      setStatus({ kind: "error", message: "We couldn't reach the server. Please check your connection and try again." });
    }
  }

  if (status.kind === "success") {
    return (
      <div role="status" className="rounded-lg border border-lime bg-cream-soft p-8 animate-fade-in">
        <h2 className="text-3xl">Thank you. Your enquiry has been sent.</h2>
        <p className="mt-3 text-ink-soft">
          We&apos;ll get back to you with a quote, including shipping to your country, as soon as possible.
        </p>
        <button type="button" className="btn-outline mt-6" onClick={() => setStatus({ kind: "idle" })}>
          Send another enquiry
        </button>
      </div>
    );
  }

  const err = (name: keyof FieldErrors) =>
    errors[name]
      ? { "aria-invalid": true as const, "aria-describedby": id(`${name}-error`) }
      : {};

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby={id("required-note")}>
      <p id={id("required-note")} className="text-sm text-ink-soft">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={id("fullName")} label="Full name" required error={errors.fullName}>
          <input id={id("fullName")} name="fullName" type="text" autoComplete="name" required className="field" {...err("fullName")} />
        </Field>
        <Field id={id("company")} label="Company" error={errors.company}>
          <input id={id("company")} name="company" type="text" autoComplete="organization" className="field" {...err("company")} />
        </Field>
        <Field id={id("email")} label="Email" required error={errors.email}>
          <input id={id("email")} name="email" type="email" autoComplete="email" required className="field" {...err("email")} />
        </Field>
        <Field id={id("phone")} label="Phone" error={errors.phone}>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" className="field" {...err("phone")} />
        </Field>
        <Field id={id("country")} label="Country" required error={errors.country} hint="We'll include shipping to this country in your quote.">
          <input id={id("country")} name="country" type="text" autoComplete="country-name" required className="field" {...err("country")} />
        </Field>
      </div>

      <fieldset aria-describedby={errors.collections ? id("collections-error") : undefined}>
        <legend className="text-sm font-medium">Collection(s) of interest</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {COLLECTION_OPTIONS.map((o) => (
            <label
              key={o.value}
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-ink/15 px-4 text-sm transition-colors has-[:checked]:border-lime has-[:checked]:bg-lime/25 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-olive"
            >
              <input type="checkbox" name="collections" value={o.value} className="size-4 accent-olive" />
              {o.label}
            </label>
          ))}
        </div>
        <ErrorText id={id("collections-error")} text={errors.collections} />
      </fieldset>

      <div className="grid gap-6 sm:grid-cols-3">
        <Field id={id("product")} label="Product name / code" error={errors.product} className="sm:col-span-3">
          <input id={id("product")} name="product" type="text" placeholder="e.g. BG-SD-571-B" className="field" {...err("product")} />
        </Field>
        <Field id={id("quantity")} label="Quantity" error={errors.quantity}>
          <input id={id("quantity")} name="quantity" type="text" inputMode="numeric" className="field" {...err("quantity")} />
        </Field>
        <Field id={id("deliveryDate")} label="Required delivery date" error={errors.deliveryDate}>
          <input id={id("deliveryDate")} name="deliveryDate" type="date" className="field" {...err("deliveryDate")} />
        </Field>
        <fieldset>
          <legend className="text-sm font-medium">Branding / printing needed?</legend>
          <div className="mt-2 flex gap-2">
            {[
              ["yes", "Yes"],
              ["no", "No"],
            ].map(([v, l]) => (
              <label
                key={v}
                className="inline-flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-md border border-ink/20 text-sm has-[:checked]:border-lime has-[:checked]:bg-lime/25 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-olive"
              >
                <input type="radio" name="branding" value={v} className="size-4 accent-olive" />
                {l}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <Field id={id("message")} label="Message / questions" required error={errors.message}>
        <textarea id={id("message")} name="message" rows={6} required className="field resize-y" {...err("message")} />
      </Field>

      <Field
        id={id("attachment")}
        label="Attach your logo or artwork (optional)"
        error={errors.attachment}
        hint="PDF, PNG, JPG, SVG, AI, EPS or ZIP, up to 4 MB."
      >
        <input
          id={id("attachment")}
          name="attachment"
          type="file"
          accept={ACCEPTED_FILES}
          className="field file:mr-4 file:rounded-full file:border-0 file:bg-cream file:px-4 file:py-1.5 file:text-sm file:text-ink"
          {...err("attachment")}
        />
      </Field>

      <div aria-live="polite" role="status">
        {status.kind === "error" && (
          <p className="rounded-md border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-800">{status.message}</p>
        )}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status.kind === "sending"} aria-disabled={status.kind === "sending"}>
        {status.kind === "sending" ? "Sending…" : "Send quote request"}
      </button>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  error,
  hint,
  className = "",
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
        {required && (
          <span aria-hidden="true" className="text-olive-ink">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-xs text-ink-soft">{hint}</p>}
      <ErrorText id={`${id}-error`} text={error} />
    </div>
  );
}

function ErrorText({ id, text }: { id: string; text?: string }) {
  if (!text) return null;
  return (
    <p id={id} className="mt-1.5 text-sm text-red-800">
      {text}
    </p>
  );
}
