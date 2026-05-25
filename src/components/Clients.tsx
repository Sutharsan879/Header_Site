import Image from "next/image";
import { clients, featuredClients } from "@/lib/site-data";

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
            Trusted by Tier 1 manufacturers, industrial leaders, and precision engineering companies.
          </p>
        </div>
        <p className="clients-label">Featured Tier 1 companies</p>
        <div className="client-logos-grid">
          {featuredClients.map((client) => (
            <div key={client.name} className="card-surface client-logo-card">
              <div className="client-logo-panel">
                <div className="client-logo-wrap">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    width={220}
                    height={88}
                    className="client-logo-img"
                  />
                </div>
              </div>
              <div className="client-info-panel">
                <p className="client-name">{client.name}</p>
                <p className="client-subtitle">{client.shortName}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="clients-label clients-label-secondary">Additional client base</p>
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
