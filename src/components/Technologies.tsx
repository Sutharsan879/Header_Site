"use client";

import { useState } from "react";
import { techTabs } from "@/lib/site-data";

const tabs = [
  { id: "frontend", label: "Front-End" },
  { id: "backend", label: "Back-End" },
  { id: "mobile", label: "Mobile" },
  { id: "industrial", label: "Industrial" },
  { id: "database", label: "Databases" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function Technologies() {
  const [active, setActive] = useState<TabId>("frontend");
  const pills = techTabs[active];

  return (
    <section id="technologies" className="section section-alt">
      <div className="container-main">
        <div className="section-header">
          <div className="section-label">Our Stack</div>
          <h2 className="section-title font-head">
            Technologies We <span className="gradient-text">Master</span>
          </h2>
          <p className="section-desc">
            Modern stacks for web, mobile, industrial automation, and enterprise integration.
          </p>
        </div>

        <div className="tech-tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActive(tab.id)}
              className={`tab-btn ${active === tab.id ? "is-active" : ""}`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="tech-pills-grid">
          {pills.map((pill) => (
            <span key={pill} className="tech-pill-item">
              {pill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
