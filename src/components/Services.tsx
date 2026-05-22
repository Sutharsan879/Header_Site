import Link from "next/link";
import {
  Monitor,
  Smartphone,
  Network,
  ScanLine,
  Gauge,
  Package,
  Truck,
  Headphones,
  ArrowRight,
  LucideIcon,
} from "lucide-react";
import { services } from "@/lib/site-data";

const iconMap: Record<string, LucideIcon> = {
  monitor: Monitor,
  smartphone: Smartphone,
  network: Network,
  scan: ScanLine,
  gauge: Gauge,
  package: Package,
  truck: Truck,
  headset: Headphones,
};

export default function Services() {
  return (
    <section id="services" className="section section-dark">
      <div className="container-main">
        <div className="section-header">
          <div className="section-label">What We Build</div>
          <h2 className="section-title font-head">
            Our <span className="gradient-text">Core Expertise</span>
          </h2>
          <p className="section-desc">
            End-to-end software and industrial automation solutions crafted with precision and
            scalability.
          </p>
        </div>

        <div className="services-grid">
          {services.map((svc, i) => {
            const Icon = iconMap[svc.icon] ?? Monitor;
            return (
              <Link
                key={svc.title}
                href={svc.title.includes("Support") ? "/contact" : "#portfolio"}
                className="card-surface service-card"
                data-index={String(i + 1).padStart(2, "0")}
              >
                <div className="service-icon-wrap">
                  <Icon size={24} />
                </div>
                <h3>{svc.title}</h3>
                <p>{svc.description}</p>
                <div className="service-tags">
                  {svc.tags.map((tag) => (
                    <span key={tag} className="service-tag">
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="service-link">
                  Learn More <ArrowRight size={14} />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
