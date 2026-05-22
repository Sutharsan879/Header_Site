import Image from "next/image";
import Link from "next/link";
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
            <p>
              {company.tagline} {company.name} | Chennai, India | {company.website}
            </p>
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
            <ul>
              <li>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </li>
              {company.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/\s/g, "")}`}>{phone}</a>
                </li>
              ))}
              <li>{company.address}</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <Link href="/contact">Privacy &amp; Terms</Link>
        </div>
      </div>
    </footer>
  );
}
