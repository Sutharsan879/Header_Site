import Link from "next/link";
import {
  Network,
  Gauge,
  Package,
  HeartPulse,
  Truck,
  Receipt,
  LucideIcon,
} from "lucide-react";
import { portfolio, projectsTable } from "@/lib/site-data";

const iconMap: Record<string, LucideIcon> = {
  network: Network,
  gauge: Gauge,
  package: Package,
  heart: HeartPulse,
  truck: Truck,
  receipt: Receipt,
};

export default function Portfolio() {
  return (
    <section id="portfolio" className="section section-dark">
      <div className="container-main">
        <div className="section-header">
          <div className="section-label">Project Highlights</div>
          <h2 className="section-title font-head">
            Work That <span className="gradient-text">Speaks</span>
          </h2>
          <p className="section-desc">
            Delivering measurable impact across manufacturing sectors.
          </p>
        </div>

        <div className="portfolio-grid">
          {portfolio.map((project) => {
            const Icon = iconMap[project.icon] ?? Network;
            return (
              <div
                key={project.title}
                className={`card-surface portfolio-card ${project.wide ? "is-wide" : ""}`}
              >
                <div className="portfolio-body">
                  <span className="p-tag">{project.tag}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="p-tech">
                    {project.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
                <div className="portfolio-visual">
                  <Icon size={48} />
                </div>
              </div>
            );
          })}
        </div>

        <div className="card-surface projects-table-wrap">
          <h3 className="font-head">Successfully Implemented Projects</h3>
          <table className="projects-table">
            <thead>
              <tr>
                <th>Project Solution</th>
                <th>Target Domain</th>
                <th>Key Technology</th>
              </tr>
            </thead>
            <tbody>
              {projectsTable.map((row) => (
                <tr key={row.solution}>
                  <td>{row.solution}</td>
                  <td>{row.domain}</td>
                  <td>{row.tech}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="section-cta">
          <Link href="/contact" className="btn-primary">
            Discuss Your Project
          </Link>
        </div>
      </div>
    </section>
  );
}
