import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone, ArrowLeft, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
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
                  <a href={`mailto:${company.email}`} className="contact-info-item">
                    <span className="contact-info-icon">
                      <Mail size={20} />
                    </span>
                    <span>{company.email}</span>
                  </a>
                  {company.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="contact-info-item"
                    >
                      <span className="contact-info-icon">
                        <Phone size={20} />
                      </span>
                      <span>{phone}</span>
                    </a>
                  ))}
                  <div className="contact-info-item">
                    <span className="contact-info-icon">
                      <MapPin size={20} />
                    </span>
                    <span>{company.address}</span>
                  </div>
                  <a
                    href={`https://${company.website}`}
                    target="_blank"
                    rel="noreferrer"
                    className="contact-info-item"
                  >
                    <span className="contact-info-icon">
                      <Globe size={20} />
                    </span>
                    <span>{company.website}</span>
                  </a>
                </div>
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
                <ContactForm email={company.email} whatsapp={company.whatsapp} />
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
