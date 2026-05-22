import { whyHeaders } from "@/lib/site-data";

export default function WhyHeaders() {
  return (
    <section id="why" className="section section-dark">
      <div className="container-main">
        <div className="section-header">
          <div className="section-label">Why Headers Software?</div>
          <h2 className="section-title font-head">
            <span className="gradient-text-magenta">100% Accuracy</span> Focus — Performance at Scale
          </h2>
          <p className="section-desc">
            Intelligent industrial automation and manufacturing software tailored to optimize your
            operations.
          </p>
        </div>
        <div className="why-grid">
          <div className="card-surface why-card is-stat">
            <div className="why-stat-num gradient-text-magenta">100%</div>
            <p>
              Accuracy focus across traceability, inventory, and production workflows
            </p>
          </div>
          {whyHeaders.map((text) => (
            <div key={text.slice(0, 40)} className="card-surface why-card">
              <p>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
