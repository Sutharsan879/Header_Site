import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import About from "@/components/About";
import Services from "@/components/Services";
import Technologies from "@/components/Technologies";
import Portfolio from "@/components/Portfolio";
import Team from "@/components/Team";
import WhyHeaders from "@/components/WhyHeaders";
import Industries from "@/components/Industries";
import Clients from "@/components/Clients";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";
import { siteConfig } from "@/lib/metadata";

/** Home page (index) — route: / */
export const metadata: Metadata = {
  title: {
    absolute: `${siteConfig.name} | Industrial Software & Automation Chennai`,
  },
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroCarousel />
        <About />
        <Services />
        <Technologies />
        <Portfolio />
        <Team />
        <WhyHeaders />
        <Industries />
        <Clients />
      </main>
      <Footer />
      <WhatsAppButton />
      <BackToTop />
    </>
  );
}
