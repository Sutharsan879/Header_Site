"use client";

import Link from "next/link";
import { useCallback, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowRight as ArrowIcon } from "lucide-react";
import { heroSlides } from "@/lib/site-data";

function MetricBar({
  label,
  value,
  width,
  variant,
}: {
  label: string;
  value: string;
  width: number;
  variant: "cyan" | "magenta";
}) {
  return (
    <div className="metric-row">
      <div className="metric-row-header">
        <span>{label}</span>
        <span className={value === "Online" ? "online" : ""}>{value}</span>
      </div>
      <div className="metric-bar">
        <div
          className={`metric-fill ${variant === "magenta" ? "magenta" : ""}`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

function HeroPanel({ slide }: { slide: (typeof heroSlides)[number] }) {
  const panel = slide.panel;

  return (
    <div className="card-surface hero-panel">
      <div className="hero-panel-header">
        <span className="live-dot" />
        {"title" in panel && panel.title}
      </div>
      <div className="hero-panel-body">
        {"metrics" in panel &&
          panel.metrics?.map((m) => <MetricBar key={m.label} {...m} />)}
        {"logs" in panel &&
          panel.logs?.map((log, i) => (
            <div key={log} className="hero-log">
              <time>09:{14 + i}</time>
              {log}
            </div>
          ))}
      </div>
    </div>
  );
}

function HeroCopy({ slide }: { slide: (typeof heroSlides)[number] }) {
  return (
    <div className="hero-copy-inner">
      <h1 className="hero-title font-head">
        <span className="line-muted">{slide.line1}</span>
        <span className="line-accent gradient-text">{slide.line2}</span>
        <span className="line-muted">
          {slide.line3 ? `${slide.line3} ` : null}
          <span className="highlight">{slide.highlight}</span>
        </span>
      </h1>
      <p className="hero-desc">{slide.description}</p>
      <div className="hero-actions">
        <Link href={slide.primaryCta.href} className="btn-primary">
          {slide.primaryCta.label}
        </Link>
        <Link href={slide.secondaryCta.href} className="btn-ghost">
          {slide.secondaryCta.label}
          <ArrowIcon size={18} />
        </Link>
      </div>
      <div className="tech-pills">
        {slide.tech.map((t) => (
          <span key={t} className="tech-pill">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const total = heroSlides.length;

  const goTo = useCallback(
    (idx: number) => setCurrent((idx + total) % total),
    [total]
  );

  return (
    <section id="home" className="hero">
      <div className="hero-bg" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />
      <div className="hero-orb hero-orb-3" />
      <div className="hero-grid" />

      <div className="hero-stage">
        <div className="container-main hero-content">
          <div className="hero-grid-layout">
            <div className="hero-copy-col">
              {heroSlides.map((slide, index) => (
                <div
                  key={slide.line2}
                  className={`hero-slide-layer ${index === current ? "is-active" : ""}`}
                  aria-hidden={index !== current}
                >
                  <HeroCopy slide={slide} />
                </div>
              ))}
            </div>

            <div className="hero-panel-col">
              {heroSlides.map((slide, index) => (
                <div
                  key={slide.line2}
                  className={`hero-panel-layer ${index === current ? "is-active" : ""}`}
                  aria-hidden={index !== current}
                >
                  <HeroPanel slide={slide} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hero-controls">
        <button
          type="button"
          onClick={() => goTo(current - 1)}
          className="carousel-btn"
          aria-label="Previous slide"
        >
          <ArrowLeft size={18} />
        </button>
        <div className="carousel-dots">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              className={`carousel-dot ${i === current ? "is-active" : ""}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => goTo(current + 1)}
          className="carousel-btn"
          aria-label="Next slide"
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
}
