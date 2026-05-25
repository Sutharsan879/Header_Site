import { Users, Settings, Headphones, Building2, Smartphone, Zap } from "lucide-react";
import { teamStrength } from "@/lib/site-data";

const icons = [Users, Settings, Headphones, Building2, Smartphone, Zap];

export default function Team() {
  return (
    <section id="team" className="section section-alt">
      <div className="container-main">
        <div className="section-header">
          <div className="section-label">Team Strength</div>
          {/* <h2 className="section-title font-head">
            Experts in <span className="gradient-text">Automation & ERP</span>
          </h2> */}
        </div>
        <div className="feature-grid">
          {teamStrength.map((item, i) => {
            const Icon = icons[i] ?? Users;
            return (
              <div key={item} className="card-surface feature-card">
                <Icon className="feature-icon" size={24} />
                <p>{item}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
