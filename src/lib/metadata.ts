import type { Metadata } from "next";

export const siteConfig = {
  name: "Headers Software Solutions",
  legalName: "Headers Software Solutions Pvt Ltd",
  shortName: "Headers Software",
  description:
    "Chennai-based industrial software consultancy — custom software, ERP integration, IoT traceability, and shop-floor automation for global manufacturing.",
  url: "https://www.headerssoftware.com",
  email: "headerssoftware@gmail.com",
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Industrial Software & Automation Chennai`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.legalName }],
  creator: siteConfig.legalName,
  publisher: siteConfig.legalName,
  keywords: [
    "Headers Software Solutions",
    "industrial software Chennai",
    "ERP integration",
    "traceability system",
    "shop floor automation",
    "barcode solutions",
    "manufacturing software India",
  ],
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/assets/logo-icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
    shortcut: "/assets/logo-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.name,
    description: siteConfig.description,
    images: [
      {
        url: "/assets/logo.png",
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["/assets/logo.png"],
  },
  robots: { index: true, follow: true },
};
