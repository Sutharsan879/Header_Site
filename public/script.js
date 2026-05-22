/* Headers Software Solutions — static site interactions */

(function () {
  document.documentElement.setAttribute("data-theme", "light");
  localStorage.removeItem("headers-theme");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", "#f4f7fc");

  const UI_KEY = "headers-ui";

  function applyUiStyle(style) {
    document.documentElement.setAttribute("data-ui", style);
    localStorage.setItem(UI_KEY, style);
    document.querySelectorAll(".ui-style-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.ui === style);
    });
  }

  const initialUi = document.documentElement.getAttribute("data-ui") || "studio";
  applyUiStyle(initialUi);

  document.querySelectorAll(".ui-style-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const style = btn.dataset.ui;
      if (style === "studio" || style === "industrial" || style === "aurora") {
        applyUiStyle(style);
      }
    });
  });

  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("is-scrolled", window.scrollY > 40);
    });
  }

  const hamburger = document.querySelector(".hamburger");
  const navPanel = document.querySelector(".nav-mobile-panel");
  const navOverlay = document.querySelector(".nav-overlay");
  const navClose = document.querySelector(".nav-close-btn");

  function closeNav() {
    navPanel?.classList.remove("is-open");
    navPanel?.setAttribute("aria-hidden", "true");
    hamburger?.classList.remove("is-active");
    navOverlay?.classList.remove("is-visible");
    header?.classList.remove("menu-open");
    hamburger?.setAttribute("aria-expanded", "false");
    hamburger?.setAttribute("aria-label", "Open menu");
    document.body.style.overflow = "";
  }

  function openNav() {
    navPanel?.classList.add("is-open");
    navPanel?.setAttribute("aria-hidden", "false");
    navPanel?.scrollTo(0, 0);
    hamburger?.classList.add("is-active");
    navOverlay?.classList.add("is-visible");
    header?.classList.add("menu-open");
    hamburger?.setAttribute("aria-expanded", "true");
    hamburger?.setAttribute("aria-label", "Close menu");
    document.body.style.overflow = "hidden";
  }

  if (hamburger && navPanel) {
    hamburger.addEventListener("click", () => {
      if (navPanel.classList.contains("is-open")) closeNav();
      else openNav();
    });
    navClose?.addEventListener("click", closeNav);
    navOverlay?.addEventListener("click", closeNav);
    navPanel.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", closeNav);
    });
  }

  const slides = document.querySelectorAll(".hero-slide");
  const dots = document.querySelectorAll(".carousel-dot");
  const prevBtn = document.querySelector(".carousel-btn.prev");
  const nextBtn = document.querySelector(".carousel-btn.next");
  let current = 0;
  let timer;

  const panels = document.querySelectorAll(".hero-panel-item");

  function showSlide(idx) {
    if (!slides.length) return;
    current = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("is-active", i === current));
    dots.forEach((d, i) => d.classList.toggle("is-active", i === current));
    panels.forEach((p, i) => p.classList.toggle("is-active", i === current));
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 6000);
  }

  if (slides.length) {
    showSlide(0);
    startAuto();
    prevBtn?.addEventListener("click", () => {
      showSlide(current - 1);
      startAuto();
    });
    nextBtn?.addEventListener("click", () => {
      showSlide(current + 1);
      startAuto();
    });
    dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        showSlide(i);
        startAuto();
      });
    });
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("is-active"));
      document.querySelectorAll(".tech-panel").forEach((p) => p.classList.remove("is-active"));
      btn.classList.add("is-active");
      document.getElementById("tab-" + tab)?.classList.add("is-active");
    });
  });

  const statItems = document.querySelectorAll(".stat-item[data-target]");
  if (statItems.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || entry.target.classList.contains("counted")) return;
          entry.target.classList.add("counted");
          const el = entry.target;
          const target = +el.dataset.target;
          const numEl = el.querySelector(".stat-num");
          const suffix = el.dataset.suffix || "";
          let start = 0;
          const step = target / 80;
          const tick = () => {
            start = Math.min(start + step, target);
            if (numEl) numEl.textContent = Math.floor(start) + suffix;
            if (start < target) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.unobserve(el);
        });
      },
      { threshold: 0.5 }
    );
    statItems.forEach((i) => observer.observe(i));
  }

  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      backToTop.hidden = window.scrollY <= 400;
    });
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
