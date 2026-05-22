import type { Metadata, Viewport } from "next";
import { defaultMetadata } from "@/lib/metadata";
import ThemeScript from "@/components/ThemeScript";
import "./globals.css";
import "./theme-alt.css";

export const viewport: Viewport = {
  themeColor: "#f4f7fc",
};

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      data-ui="studio"
      suppressHydrationWarning
      className="scroll-smooth"
    >
      <head>
        <ThemeScript />
        <meta name="theme-color" content="#f4f7fc" />
      </head>
      <body className="min-h-screen antialiased font-sans">{children}</body>
    </html>
  );
}
