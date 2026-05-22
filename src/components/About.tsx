"use client";

import { useEffect, useRef, useState, type ElementType } from "react";
import { Cpu, ShieldCheck, Wrench, Users, FolderKanban, Building2, Target } from "lucide-react";
import { hardwareSynergy, stats } from "@/lib/site-data";

const icons: Record<string, ElementType> = {
  users: Users,
  projects: FolderKanban,
  clients: Building2,
  accuracy: Target,
};

const highlights = [
  {
    icon: Cpu,
    title: "AI & Automation",
    text: "Integrating intelligent automation and ERP into every layer of your operations",
  },
  {
    icon: ShieldCheck,
    title: "100% Accuracy Focus",
    text: "Performance at scale with rigorous quality and timely delivery",
  },
  {
    icon: Wrench,
    title: hardwareSynergy.title,
    text: hardwareSynergy.intro,
  },
];

function AnimatedStat({
  target,
  suffix,
  label,
  featured,
  icon,
}: (typeof stats)[0]) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const Icon = icons[icon] ?? Users;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        let start = 0;
        const step = target / 80;
        const tick = () => {
          start = Math.min(start + step, target);
          setCount(Math.floor(start));
          if (start < target) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className={`stat-item ${featured ? "is-featured" : ""}`}>
      <Icon className="stat-icon" size={24} />
      <div className="stat-num gradient-text">
        {count}
        {suffix}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container-main">
        <div className="about-grid">
          <div className="card-surface about-card about-stats-card">
            <h3 className="about-card-title font-head">Bridging the Gap</h3>
            <p className="about-card-sub">
              Between code and industrial excellence — Headers Software Solutions
            </p>
            <div className="stat-grid">
              {stats.map((s) => (
                <AnimatedStat key={s.label} {...s} />
              ))}
            </div>
          </div>

          <div className="about-text">
            <div className="section-header section-header-left">
              <div className="section-label">About Our Consultancy</div>
              <h2 className="section-title">
                Specialized <span className="gradient-text">Industrial Software</span> Consultancy
              </h2>
            </div>
            <h3 className="about-subheading font-head">Who We Are</h3>
            <p>
              Based in Chennai, we are a specialized consultancy delivering software development and
              industrial automation solutions. We focus on innovation, process optimization, and
              technology-driven transformation for global industries.
            </p>
            <h3 className="about-subheading font-head">Our Vision</h3>
            <p>
              We are independently driven, utilizing the latest technologies in AI, Industrial
              Automation, and ERP integration. Our team is dedicated to building products that are{" "}
              <strong style={{ color: "var(--text)" }}>independent, robust, and scalable</strong>.
            </p>
            <div className="hardware-synergy-block">
              <h3 className="about-subheading font-head">{hardwareSynergy.subtitle}</h3>
              <p>{hardwareSynergy.intro}</p>
              <ul className="hardware-synergy-list">
                {hardwareSynergy.categories.map(({ label, text }) => (
                  <li key={label}>
                    <strong>{label}:</strong> {text}
                  </li>
                ))}
              </ul>
            </div>
            <div className="highlight-list">
              {highlights.map(({ icon: Icon, title, text }) => (
                <div key={title} className="highlight-item">
                  <div className="highlight-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <strong>{title}</strong>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
