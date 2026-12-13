"use client";

import { useId, useRef, useState } from "react";

type Field = "name" | "email" | "subject" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_MESSAGE = 10;
const FIELDS: Field[] = ["name", "email", "subject", "message"];

/** Returns an error message per invalid field; an empty object means the form is valid. */
export function validateContact(v: Values): Errors {
  const errors: Errors = {};
  if (!v.name.trim()) errors.name = "Please enter your name.";
  if (!v.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_PATTERN.test(v.email.trim())) errors.email = "Please enter a valid email address, like name@example.com.";
  if (!v.subject.trim()) errors.subject = "Please add a subject.";
  if (v.message.trim().length < MIN_MESSAGE) errors.message = `Please write a message of at least ${MIN_MESSAGE} characters.`;
  return errors;
}

/** Builds the mailto: link. Name and reply address go in the body so they survive any mail app. */
export function buildMailto(to: string, v: Values): string {
  const params = new URLSearchParams();
  params.set("subject", v.subject.trim());
  params.set("body", `${v.message.trim()}\n\n—\nName: ${v.name.trim()}\nReply to: ${v.email.trim()}`);
  // URLSearchParams encodes spaces as "+", which some mail apps show literally.
  return `mailto:${to}?${params.toString().replace(/\+/g, "%20")}`;
}

/**
 * Prepares an email in the visitor's own mail app. Nothing is sent by this
 * website: there is no backend. We never show a "message sent" confirmation.
 */
export function MailtoForm({ email }: { email: string }) {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<Values>({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [opened, setOpened] = useState(false);

  const update = (field: Field) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    // After the first submit attempt, re-check as the visitor types so errors clear promptly.
    if (submitted) setErrors(validateContact(next));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    const found = validateContact(values);
    setErrors(found);
    const firstInvalid = FIELDS.find((f) => found[f]);
    if (firstInvalid) {
      formRef.current?.ownerDocument.getElementById(`${id}-${firstInvalid}`)?.focus();
      setOpened(false);
      return;
    }
    window.location.href = buildMailto(email, values);
    setOpened(true);
  };

  const inputClass = (field: Field) =>
    `mt-1.5 block w-full rounded-xl border bg-white px-3.5 py-2.5 text-base shadow-sm focus:outline-none focus:ring-2 ${
      errors[field] ? "border-red-600 focus:ring-red-600/20" : "border-line focus:border-accent focus:ring-brand/15"
    }`;

  const fieldProps = (field: Field) => ({
    id: `${id}-${field}`,
    name: field,
    value: values[field],
    onChange: update(field),
    required: true,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${id}-${field}-error` : undefined,
    className: inputClass(field),
  });

  const label = (field: Field, text: string) => (
    <label htmlFor={`${id}-${field}`} className="block text-sm font-semibold text-ink">
      {text} <span className="text-accent-strong" aria-hidden="true">*</span>
    </label>
  );

  const error = (field: Field) =>
    errors[field] ? (
      <p id={`${id}-${field}-error`} className="mt-1.5 text-sm font-medium text-red-700">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="card grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
      <div>
        {label("name", "Name")}
        <input type="text" autoComplete="name" maxLength={100} {...fieldProps("name")} />
        {error("name")}
      </div>
      <div>
        {label("email", "Email")}
        <input type="email" autoComplete="email" inputMode="email" maxLength={200} {...fieldProps("email")} />
        {error("email")}
      </div>
      <div className="sm:col-span-2">
        {label("subject", "Subject")}
        <input type="text" maxLength={150} {...fieldProps("subject")} />
        {error("subject")}
      </div>
      <div className="sm:col-span-2">
        {label("message", "Message")}
        <textarea rows={6} maxLength={1500} {...fieldProps("message")} />
        {error("message")}
      </div>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button type="submit" className="btn-primary h-12 px-6">
          Open in my email app
        </button>
        <span className="text-xs text-muted">
          <span aria-hidden="true">*</span> Required
        </span>
      </div>
      <p className="text-xs text-muted sm:col-span-2" role="status" aria-live="polite">
        {opened
          ? "We tried to open your email app with this message filled in. The message has not been sent — review it and press Send in your email app. If nothing opened, email us directly at the address above."
          : "This does not send anything from the website. It opens your own email app with the message filled in, and you send it from there."}
      </p>
    </form>
  );
}
