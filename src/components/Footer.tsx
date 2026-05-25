import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/lib/site-data";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-main">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/">
              <Image
                src="/assets/logo-light.png"
                alt="Headers Software Solutions"
                width={180}
                height={38}
                className="logo-img"
              />
            </Link>
            <p>{company.address}</p>
            <div className="social-links">
              <a
                href={company.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${company.shortName} on LinkedIn`}
                title="LinkedIn"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M4.98 3.5a2.49 2.49 0 1 0 0 4.98 2.49 2.49 0 0 0 0-4.98ZM3 9h4v12H3V9Zm7 0h3.83v1.64h.05c.53-1.01 1.84-2.08 3.79-2.08 4.05 0 4.8 2.67 4.8 6.14V21h-4v-5.53c0-1.32-.02-3.02-1.84-3.02-1.84 0-2.12 1.44-2.12 2.92V21h-4V9Z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${company.whatsapp}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`${company.shortName} on WhatsApp`}
                title="WhatsApp"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                >
                  <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.52 0 .18 5.34.18 11.9c0 2.09.55 4.14 1.59 5.94L0 24l6.36-1.67a11.86 11.86 0 0 0 5.7 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.44-8.41Zm-8.45 18.3h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.86 9.86 0 0 1-1.52-5.24c0-5.47 4.45-9.92 9.93-9.92 2.65 0 5.14 1.03 7.01 2.91a9.86 9.86 0 0 1 2.9 7c0 5.48-4.45 9.93-9.91 9.93Zm5.44-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47a8.94 8.94 0 0 1-1.66-2.07c-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.48-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.03-1.05 2.5 0 1.47 1.08 2.89 1.23 3.09.15.2 2.1 3.22 5.08 4.52.71.31 1.26.5 1.69.64.71.23 1.36.2 1.88.12.57-.08 1.77-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="footer-col">
            <h4 className="font-head">Company</h4>
            <ul>
              <li><Link href="/#about">About Us</Link></li>
              <li><Link href="/#services">Services</Link></li>
              <li><Link href="/#portfolio">Portfolio</Link></li>
              <li><Link href="/#clients">Clients</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="font-head">Services</h4>
            <ul>
              <li><Link href="/#services">Custom Software</Link></li>
              <li><Link href="/#services">Mobile Apps</Link></li>
              <li><Link href="/#services">Industrial IoT</Link></li>
              <li><Link href="/#services">Traceability</Link></li>
              <li><Link href="/#services">ERP Integration</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="font-head">Contact</h4>
            <ul className="footer-contact-list">
              <li>
                <a href={`mailto:${company.email}`} className="footer-contact-item">
                  <Mail size={16} strokeWidth={2} />
                  <span>{company.email}</span>
                </a>
              </li>
              {company.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/\s/g, "")}`} className="footer-contact-item">
                    <Phone size={16} strokeWidth={2} />
                    <span>{phone}</span>
                  </a>
                </li>
              ))}
              <li className="footer-contact-item">
                <MapPin size={16} strokeWidth={2} />
                <span>{company.address}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
