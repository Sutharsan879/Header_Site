/* MDQuality Apps — Interactive JS */

// ── Navbar scroll effect ──
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Hamburger menu ──
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('active');
  const open = navLinks.classList.contains('open');
  hamburger.setAttribute('aria-expanded', open);
  // Close dropdown when mobile nav closes
  const menu = document.querySelector('.svc-menu');
  if (menu) menu.classList.remove('open');
});
// Close on link click
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  });
});

// ── Stat counter animation ──
(function () {
  const items = document.querySelectorAll('.about-stat-item');
  if (!items.length) return;

  function animateCount(el, target, duration) {
    let start = 0;
    const step = target / (duration / 16);
    const tick = () => {
      start = Math.min(start + step, target);
      el.textContent = Math.floor(start);
      if (start < target) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const item = entry.target;
      if (item.classList.contains('counted')) return;
      item.classList.add('counted');
      const numEl = item.querySelector('.asi-num');
      if (numEl) animateCount(numEl, +numEl.dataset.target, 1600);
      observer.unobserve(item);
    });
  }, { threshold: 0.5 });

  items.forEach(i => observer.observe(i));
})();

// ── Hero Carousel ──
(function () {
  const track = document.getElementById('hcTrack');
  const dotBtns = document.querySelectorAll('.hc-dot-btn');
  const prevBtn = document.getElementById('hcPrev');
  const nextBtn = document.getElementById('hcNext');
  if (!track) return;

  const slides = track.querySelectorAll('.hc-slide');
  const total = slides.length;
  let current = 0;
  let timer;

  function goTo(idx) {
    current = (idx + total) % total;
    track.style.transform = `translateX(-${current * 100}%)`;
    dotBtns.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function startAuto() {
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), 4500);
  }

  prevBtn.addEventListener('click', () => { goTo(current - 1); startAuto(); });
  nextBtn.addEventListener('click', () => { goTo(current + 1); startAuto(); });
  dotBtns.forEach(btn => {
    btn.addEventListener('click', () => { goTo(+btn.dataset.slide); startAuto(); });
  });

  // Touch / swipe support
  let startX = 0;
  track.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) { goTo(current + (diff > 0 ? 1 : -1)); startAuto(); }
  });

  // Pause on hover
  track.closest('.hero-carousel-wrap').addEventListener('mouseenter', () => clearInterval(timer));
  track.closest('.hero-carousel-wrap').addEventListener('mouseleave', startAuto);

  startAuto();
})();

// ── Inject Services dropdown + bind toggle ──
(function () {
  const ph = document.querySelector('#navLinks .nav-svc-placeholder');
  if (!ph) return;

  ph.outerHTML = `<div class="svc-menu">
    <button class="svc-menu-btn" id="svcMenuBtn">Services
      <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
        <path d="M1 1L5 5L9 1" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </button>
    <div class="svc-menu-panel" id="svcMenuPanel">
      <div class="svc-menu-grid">
        <a href="android-app-development.html" class="svc-menu-item"><div class="svc-mi-icon"><i class="bi bi-android2"></i></div><div class="svc-mi-body"><div class="svc-mi-name">Android App Development</div><div class="svc-mi-tech">Kotlin · Java · Flutter</div></div></a>
        <a href="ios-app-development.html" class="svc-menu-item"><div class="svc-mi-icon"><i class="bi bi-apple"></i></div><div class="svc-mi-body"><div class="svc-mi-name">iOS App Development</div><div class="svc-mi-tech">Swift · SwiftUI · Xcode</div></div></a>
        <a href="web-development.html" class="svc-menu-item"><div class="svc-mi-icon"><i class="bi bi-globe"></i></div><div class="svc-mi-body"><div class="svc-mi-name">Web Design &amp; Development</div><div class="svc-mi-tech">React · Next.js · Laravel</div></div></a>
        <a href="ar-vr-development.html" class="svc-menu-item"><div class="svc-mi-icon"><i class="bi bi-unity"></i></div><div class="svc-mi-body"><div class="svc-mi-name">AR / VR Development</div><div class="svc-mi-tech">Unity · ARKit · ARCore</div></div></a>
        <a href="iot-app-development.html" class="svc-menu-item"><div class="svc-mi-icon"><i class="bi bi-rss"></i></div><div class="svc-mi-body"><div class="svc-mi-name">IoT App Development</div><div class="svc-mi-tech">MQTT · AWS IoT · Azure</div></div></a>
        <a href="process-automation.html" class="svc-menu-item"><div class="svc-mi-icon"><i class="bi bi-robot"></i></div><div class="svc-mi-body"><div class="svc-mi-name">Process Automation</div><div class="svc-mi-tech">RPA · Python · AI/ML</div></div></a>
        <a href="automation-testing.html" class="svc-menu-item"><div class="svc-mi-icon"><i class="bi bi-bug"></i></div><div class="svc-mi-body"><div class="svc-mi-name">Automation Testing</div><div class="svc-mi-tech">Selenium · Jest · Appium</div></div></a>
        <a href="custom-crm-erp.html" class="svc-menu-item"><div class="svc-mi-icon"><i class="bi bi-database-fill-gear"></i></div><div class="svc-mi-body"><div class="svc-mi-name">Custom CRM / ERP</div><div class="svc-mi-tech">.NET · Node.js · PostgreSQL</div></div></a>
      </div>
    </div>
  </div>`;

  const btn = document.getElementById('svcMenuBtn');
  const panel = document.getElementById('svcMenuPanel');
  const menu = btn.closest('.svc-menu');
  const navLinks = document.getElementById('navLinks');
  const hamburger = document.getElementById('hamburger');

  function closeDropdown() { menu.classList.remove('open'); }
  function closeNav() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
  }

  function toggle(e) {
    e.stopPropagation();
    const isOpen = menu.classList.contains('open');
    closeDropdown();
    if (!isOpen) menu.classList.add('open');
  }

  btn.addEventListener('click', toggle);

  document.addEventListener('click', (e) => { if (!menu.contains(e.target)) closeDropdown(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeDropdown(); closeNav(); } });

  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    closeDropdown();
    closeNav();
  }));
})();

// ── Testimonials Carousel ──
function moveCarousel(direction) {
  const grid = document.getElementById('testiGrid');
  if (!grid) return;
  const card = grid.querySelector('.testi-card');
  if (!card) return;
  const cardWidth = card.offsetWidth + 24;
  grid.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
}

// ── Navbar scrolled class ──
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ── Technology Tabs ──
const tabBtns = document.querySelectorAll('.tab-btn');
const techPanels = document.querySelectorAll('.tech-panel');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    techPanels.forEach(p => p.classList.remove('active'));
    btn.classList.add('active');
    const target = document.getElementById('tab-' + btn.dataset.tab);
    if (target) target.classList.add('active');
  });
});

// ── Handle direct links to tech tabs ──
function handleTechHash() {
  const hash = window.location.hash;
  if (hash.startsWith('#tech-')) {
    const tab = hash.replace('#tech-', '');
    const btn = document.querySelector(`.tab-btn[data-tab="${tab}"]`);
    if (btn) {
      btn.click();
      const techSection = document.getElementById('technologies');
      if (techSection) {
        setTimeout(() => techSection.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }
}
window.addEventListener('hashchange', handleTechHash);
handleTechHash();

// ── Back to top ──
const btt = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  btt.classList.toggle('visible', window.scrollY > 400);
});
btt.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ── Scroll reveal ──
const revealEls = document.querySelectorAll(
  '.service-card, .portfolio-card, .industry-card, .testi-card, ' +
  '.tech-pill, .highlight-item, .contact-method, .about-card, ' +
  '.section-header, .about-text, .contact-info, .contact-form-wrap, ' +
  '.footer-col, .footer-brand, .office'
);

revealEls.forEach(el => el.setAttribute('data-reveal', ''));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('revealed'), i * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ── Contact Form ──
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', function () {
    const btn = form.querySelector('button[type="submit"]');
    if (btn) {
      btn.textContent = 'Sending...';
      btn.disabled = true;
    }
  });
}

// ── Client Logos ──
const clients = [
  { name: "Algoshack", logo: "img/logos/algoshack.webp" },
  { name: "Igreen", logo: "img/logos/igreen.png" },
  { name: "Evtron", logo: "img/logos/evtron.png" },
  { name: "Fujifilm", logo: "img/logos/fujifilm.svg" },
  { name: "Nadi", logo: "img/logos/nadi.png" },
  { name: "ClubNoww", logo: "img/logos/clubnoww.png" },
  { name: "Makro Agency", logo: "img/logos/makro.svg" },
  { name: "Vibro Care", logo: "" },
  { name: "Cartunez", logo: "" },
  { name: "ARpower", logo: "" },
  { name: "SAP Consultants", logo: "" },
];

const logoTrack = document.getElementById("track");

const logoHTML = clients.map(c => {
  const hasLogo = c.logo && c.logo.trim() !== "";
  let imgStyle = "width:80px;height:80px;object-fit:contain;";
  if (c.name === "ClubNoww") imgStyle = "width:120px;height:120px;object-fit:contain;";
  if (c.name === "Algoshack") imgStyle = "width:100px;height:100px;object-fit:contain;";
  return `
    <div class="logo-card ${!hasLogo ? "no-logo" : ""}">
      ${hasLogo
        ? `<img src="${c.logo}" alt="${c.name}" style="${imgStyle}">`
        : `<span class="logo-name">${c.name}</span>`
      }
    </div>
  `;
}).join("");

if (logoTrack) {
  logoTrack.innerHTML = logoHTML + logoHTML;
}

// ── Contact Form Validation ──
function handleContactSubmit() {
  const fields = [
    { id: 'fname', errId: 'err-fname', check: v => v.trim() !== '' },
    { id: 'lname', errId: 'err-lname', check: v => v.trim() !== '' },
    { id: 'email', errId: 'err-email', check: v => /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(v.trim()) },
    { id: 'phone', errId: 'err-phone', check: v => v.trim() !== '' },
    { id: 'service', errId: 'err-service', check: v => v !== '' },
    { id: 'message', errId: 'err-message', check: v => v.trim() !== '' },
  ];

  let allValid = true;

  fields.forEach(({ id, errId, check }) => {
    const el = document.getElementById(id);
    const err = document.getElementById(errId);
    const valid = check(el.value);
    el.classList.toggle('input-err', !valid);
    err.classList.toggle('show', !valid);
    if (!valid) allValid = false;
  });

  if (allValid) {
    document.getElementById('contactForm').submit();
  }
}

// Clear error state on user input
['fname', 'lname', 'email', 'phone', 'service', 'message'].forEach(id => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener('input', function () {
      this.classList.remove('input-err');
      const err = document.getElementById('err-' + id);
      if (err) err.classList.remove('show');
    });
  }
});

// ── Smooth active nav highlight ──
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a:not(.btn-nav)');
const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navAnchors.forEach(a => a.classList.remove('nav-active'));
      const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (active) active.classList.add('nav-active');
    }
  });
}, { threshold: 0.4 });
sections.forEach(s => activeObserver.observe(s));

// ── WhatsApp Button (injected globally across all pages) ──
(function () {
  const wa = document.createElement('div');
  wa.className = 'whatsapp-button';
  wa.id = 'whatsappBtn';
  wa.innerHTML = `
    <a href="https://wa.me/918838995745?text=Hello%20Team,%20I%20came%20across%20your%20website%20and%20would%20like%20to%20know%20more%20about%20your%20services.%20Please%20share%20the%20details."
       target="_blank" rel="noopener noreferrer">
      <i class="bi bi-whatsapp"></i>
    </a>`;
  document.body.appendChild(wa);

  // Always visible immediately — no scroll needed
  wa.classList.add('visible');
})();

// ── Tawk.to Live Chat (injected globally across all pages) ──
(function () {
  var Tawk_API = Tawk_API || {}, Tawk_LoadStart = new Date();
  var s1 = document.createElement("script"),
      s0 = document.getElementsByTagName("script")[0];
  s1.async = true;
  s1.src = 'https://embed.tawk.to/615ed132157d100a41ab3d06/1fhd62c5n';
  s1.charset = 'UTF-8';
  s1.setAttribute('crossorigin', '*');
  s0.parentNode.insertBefore(s1, s0);
})();