import Image from "next/image";
import { clients } from "@/lib/site-data";

export default function Clients() {
  return (
    <section id="clients" className="section section-dark">
      <div className="container-main">
        <div className="section-header">
          <div className="section-label">Social Proof</div>
          <h2 className="section-title font-head">
            Our <span className="gradient-text">Global Clientele</span>
          </h2>
          <p className="section-desc">
            Trusted by leading manufacturing and precision engineering companies.
          </p>
        </div>
        <p className="clients-label">Trusted by industry leaders</p>
        <div className="clients-grid">
          {clients.map((name) => (
            <span key={name} className="card-surface client-chip">
              {name}
            </span>
          ))}
        </div>
        <div className="clients-logo-mark">
          <Image
            src="/assets/logo-icon.png"
            alt="Headers Software"
            width={64}
            height={64}
          />
        </div>
      </div>
    </section>
  );
}
