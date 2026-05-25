"use client";

import type { FormEvent } from "react";

type ContactFormProps = {
  email: string;
  whatsapp: string;
};

function buildMailtoHref(form: HTMLFormElement, email: string) {
  const formData = new FormData(form);
  const name = String(formData.get("name") ?? "").trim();
  const senderEmail = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const subject = `Website enquiry from ${name || "a visitor"}`;
  const body = [
    `Name: ${name}`,
    `Email: ${senderEmail}`,
    phone ? `Phone: ${phone}` : "",
    "",
    "Message:",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm({ email, whatsapp }: ContactFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const href = buildMailtoHref(event.currentTarget, email);
    window.location.href = href;
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" type="text" required className="form-input" />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required className="form-input" />
        </div>
        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" className="form-input" />
        </div>
        <div className="form-group">
          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" rows={5} required className="form-input" />
        </div>
        <button type="submit" className="btn-primary" style={{ width: "100%" }}>
          Send Message
        </button>
      </form>
      <p className="form-note">
        Clicking Send Message opens an email draft to{" "}
        <a href={`mailto:${email}`}>{email}</a>. Or message us on{" "}
        <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        .
      </p>
    </>
  );
}
