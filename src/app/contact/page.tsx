import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { company } from "@/lib/site-data";
import { siteConfig } from "@/lib/metadata";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact ${siteConfig.name} for industrial software, ERP integration, IoT traceability, and automation projects in Chennai.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "var(--nav-height)", minHeight: "100vh" }}>
        <section className="contact-hero">
          <div className="contact-hero-bg" />
          <div className="container-main" style={{ position: "relative", zIndex: 1 }}>
            <Link href="/" className="contact-back">
              <ArrowLeft size={16} /> Back to Home
            </Link>
            <div className="contact-layout">
              <div>
                <div className="section-label">Contact Us</div>
                <h1 className="section-title font-head" style={{ textAlign: "left", maxWidth: "none" }}>
                  Let&apos;s Build Your <span className="gradient-text">Next Solution</span>
                </h1>
                <p className="section-desc" style={{ textAlign: "left", margin: "0 0 2rem" }}>
                  Reach out for custom software, ERP integration, industrial IoT, traceability
                  systems, or hardware-software automation projects.
                </p>
                <div className="contact-info">
                  <a href={`mailto:${company.email}`}>
                    <span className="contact-info-icon">
                      <Mail size={20} />
                    </span>
                    {company.email}
                  </a>
                  {company.phones.map((phone) => (
                    <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`}>
                      <span className="contact-info-icon">
                        <Phone size={20} />
                      </span>
                      {phone}
                    </a>
                  ))}
                  <div className="contact-info" style={{ display: "flex", alignItems: "flex-start" }}>
                    <span className="contact-info-icon">
                      <MapPin size={20} />
                    </span>
                    <span style={{ color: "var(--text-muted)" }}>{company.address}</span>
                  </div>
                </div>
                <p style={{ marginTop: "2rem", fontSize: "0.88rem", color: "var(--text-muted)" }}>
                  {company.website}
                </p>
              </div>

              <div className="card-surface contact-form-card">
                <div className="contact-form-header">
                  <Image
                    src="/assets/logo-icon.png"
                    alt="Headers Software icon"
                    width={48}
                    height={48}
                  />
                  <div>
                    <h2 className="font-head" style={{ fontSize: "1.1rem" }}>
                      {company.name}
                    </h2>
                    <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
                      {company.tagline}
                    </p>
                  </div>
                </div>
                <form action={`mailto:${company.email}`} method="post" encType="text/plain">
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
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      required
                      className="form-input"
                    />
                  </div>
                  <button type="submit" className="btn-primary" style={{ width: "100%" }}>
                    Send Message
                  </button>
                </form>
                <p className="form-note">
                  Or message us on{" "}
                  <a
                    href={`https://wa.me/${company.whatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
