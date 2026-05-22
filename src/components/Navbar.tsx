"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "@/lib/metadata";
import UiStylePicker from "@/components/UiStylePicker";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#technologies", label: "Technology" },
  { href: "/#portfolio", label: "Work" },
  { href: "/#industries", label: "Industries" },
  { href: "/#clients", label: "Clients" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const navPanelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      navPanelRef.current?.scrollTo(0, 0);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMenu = () => setOpen(false);

  const handleNavClick = (href: string) => {
    closeMenu();
    if (href.startsWith("/#")) {
      const id = href.slice(2);
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        window.history.replaceState(null, "", href);
      });
    }
  };

  return (
    <>
      <div
        className={`nav-overlay ${open ? "is-visible" : ""}`}
        onClick={closeMenu}
        aria-hidden={!open}
      />

      <nav
        ref={navPanelRef}
        className={`nav-links nav-mobile-panel ${open ? "is-open" : ""}`}
        aria-label="Main navigation"
        aria-hidden={!open}
      >
        <div className="nav-mobile-header">
          <span className="nav-mobile-title font-head">Menu</span>
          <button
            type="button"
            className="nav-close-btn"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <span /><span />
          </button>
        </div>
        <div className="nav-mobile-links">
          <div className="nav-mobile-ui-style">
            <UiStylePicker />
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (link.href.startsWith("/#")) {
                  e.preventDefault();
                  handleNavClick(link.href);
                } else {
                  closeMenu();
                }
              }}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/contact" className="btn-magenta nav-contact-btn" onClick={closeMenu}>
            Contact Us
          </Link>
        </div>
      </nav>

      <header
        role="banner"
        aria-label={siteConfig.name}
        className={`site-header ${scrolled ? "is-scrolled" : ""} ${open ? "menu-open" : ""}`}
      >
        <div className="container-main nav-inner">
          <Link
            href="/"
            className="logo-link"
            title={siteConfig.name}
            aria-label={`${siteConfig.name} — Home`}
            onClick={closeMenu}
          >
            <Image
              src="/assets/logo-light.png"
              alt=""
              width={220}
              height={46}
              className="logo-img"
              priority
            />
            <span className="sr-only">{siteConfig.name}</span>
          </Link>

          <nav className="nav-links nav-desktop" aria-label="Main navigation desktop">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link href="/contact" className="btn-magenta">
              Contact Us
            </Link>
          </nav>

          <div className="nav-actions">
            <UiStylePicker compact />
            <button
              type="button"
              className={`hamburger ${open ? "is-active" : ""}`}
              onClick={() => setOpen(!open)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
