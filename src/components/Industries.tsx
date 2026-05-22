import {
  Factory,
  Truck,
  HeartPulse,
  PackageSearch,
  Store,
  Cpu,
  Calculator,
  Building2,
} from "lucide-react";
import { industries } from "@/lib/site-data";

const icons = [Factory, Truck, HeartPulse, PackageSearch, Store, Cpu, Calculator, Building2];

export default function Industries() {
  return (
    <section id="industries" className="section section-alt">
      <div className="container-main">
        <div className="section-header">
          <div className="section-label">Industry Expertise</div>
          <h2 className="section-title font-head">
            Sectors We <span className="gradient-text">Serve</span>
          </h2>
          <p className="section-desc">
            Deep domain knowledge across manufacturing and industrial verticals.
          </p>
        </div>
        <div className="industries-grid">
          {industries.map((name, i) => {
            const Icon = icons[i] ?? Factory;
            return (
              <div key={name} className="card-surface industry-pill">
                <Icon size={18} />
                <span>{name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
