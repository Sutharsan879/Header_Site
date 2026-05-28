"use client";

import emailjs from "@emailjs/browser";
import { useState, type FormEvent } from "react";

type ContactFormProps = {
  email: string;
  whatsapp: string;
};

export default function ContactForm({ email, whatsapp }: ContactFormProps) {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    setStatus("sending");
    setFeedback("Sending your message...");

    try {
      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS is not configured yet. Please add the public EmailJS keys.");
      }

      const name = String(formData.get("name") ?? "").trim();
      const senderEmail = String(formData.get("email") ?? "").trim();
      const phone = String(formData.get("phone") ?? "").trim();
      const message = String(formData.get("message") ?? "").trim();

      await emailjs.send(
        serviceId,
        templateId,
        {
          name,
          email: senderEmail,
          phone: phone || "Not provided",
          message,
          reply_to: senderEmail,
        },
        { publicKey }
      );

      form.reset();
      setStatus("success");
      setFeedback("Thanks. Your message has been sent successfully.");
    } catch (error) {
      setStatus("error");
      setFeedback(
        error instanceof Error ? error.message : "Unable to send your message right now."
      );
    }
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
        <button
          type="submit"
          className="btn-primary"
          style={{ width: "100%" }}
          disabled={status === "sending"}
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>
      </form>
      {feedback ? (
        <p
          className={`form-status ${status === "success" ? "is-success" : ""} ${
            status === "error" ? "is-error" : ""
          }`}
        >
          {feedback}
        </p>
      ) : null}
      <p className="form-note">
        Messages are sent directly via EmailJS to{" "}
        <a href={`mailto:${email}`}>{email}</a>. Or message us on{" "}
        <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
        .
      </p>
    </>
  );
}
