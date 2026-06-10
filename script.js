/* ===== FLOATING FLOWERS ===== */
(function initFlowers() {
  const layer = document.getElementById("flowerLayer");
  if (!layer) return;

  const FLOWER_COUNT = 18;

  // SVG flower shapes as strings — purely decorative, no images needed
  const flowers = [
    // 5-petal bloom
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="VAR" height="VAR">
      <g transform="translate(20,20)">
        <ellipse cx="0" cy="-9" rx="4.5" ry="7" fill="COLOR1" opacity="0.75" transform="rotate(0)"/>
        <ellipse cx="0" cy="-9" rx="4.5" ry="7" fill="COLOR1" opacity="0.75" transform="rotate(72)"/>
        <ellipse cx="0" cy="-9" rx="4.5" ry="7" fill="COLOR1" opacity="0.75" transform="rotate(144)"/>
        <ellipse cx="0" cy="-9" rx="4.5" ry="7" fill="COLOR1" opacity="0.75" transform="rotate(216)"/>
        <ellipse cx="0" cy="-9" rx="4.5" ry="7" fill="COLOR1" opacity="0.75" transform="rotate(288)"/>
        <circle cx="0" cy="0" r="4.5" fill="COLOR2" opacity="0.9"/>
      </g>
    </svg>`,
    // 4-petal cute flower
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="VAR" height="VAR">
      <g transform="translate(20,20)">
        <ellipse cx="0" cy="-8" rx="5" ry="8" fill="COLOR1" opacity="0.7" transform="rotate(0)"/>
        <ellipse cx="0" cy="-8" rx="5" ry="8" fill="COLOR1" opacity="0.7" transform="rotate(90)"/>
        <ellipse cx="0" cy="-8" rx="5" ry="8" fill="COLOR1" opacity="0.7" transform="rotate(180)"/>
        <ellipse cx="0" cy="-8" rx="5" ry="8" fill="COLOR1" opacity="0.7" transform="rotate(270)"/>
        <circle cx="0" cy="0" r="5" fill="COLOR2" opacity="0.9"/>
      </g>
    </svg>`,
    // Daisy
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="VAR" height="VAR">
      <g transform="translate(20,20)">
        <ellipse cx="0" cy="-9" rx="3" ry="6.5" fill="COLOR1" opacity="0.72" transform="rotate(0)"/>
        <ellipse cx="0" cy="-9" rx="3" ry="6.5" fill="COLOR1" opacity="0.72" transform="rotate(45)"/>
        <ellipse cx="0" cy="-9" rx="3" ry="6.5" fill="COLOR1" opacity="0.72" transform="rotate(90)"/>
        <ellipse cx="0" cy="-9" rx="3" ry="6.5" fill="COLOR1" opacity="0.72" transform="rotate(135)"/>
        <ellipse cx="0" cy="-9" rx="3" ry="6.5" fill="COLOR1" opacity="0.72" transform="rotate(180)"/>
        <ellipse cx="0" cy="-9" rx="3" ry="6.5" fill="COLOR1" opacity="0.72" transform="rotate(225)"/>
        <ellipse cx="0" cy="-9" rx="3" ry="6.5" fill="COLOR1" opacity="0.72" transform="rotate(270)"/>
        <ellipse cx="0" cy="-9" rx="3" ry="6.5" fill="COLOR1" opacity="0.72" transform="rotate(315)"/>
        <circle cx="0" cy="0" r="4" fill="COLOR2" opacity="0.95"/>
      </g>
    </svg>`,
    // Leaf
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="VAR" height="VAR">
      <ellipse cx="20" cy="20" rx="7" ry="13" fill="COLOR1" opacity="0.55" transform="rotate(-20,20,20)"/>
      <line x1="20" y1="8" x2="20" y2="32" stroke="COLOR2" stroke-width="1" opacity="0.5" transform="rotate(-20,20,20)"/>
    </svg>`,
  ];

  const palettes = [
    { c1: "#c9a6e0", c2: "#f0d060" }, // lavender + gold
    { c1: "#e8b4e8", c2: "#e8c060" }, // pink-lavender + gold
    { c1: "#b8a8f0", c2: "#f5d480" }, // iris + warm gold
    { c1: "#d4b8f0", c2: "#c9a96e" }, // lilac + champagne
    { c1: "#f0c8e0", c2: "#d4a860" }, // blush + gold
    { c1: "#a8c8f0", c2: "#e8d080" }, // soft blue-lav + gold
    { c1: "#e0c8f8", c2: "#b89850" }, // pale violet + deep gold
  ];

  for (let i = 0; i < FLOWER_COUNT; i++) {
    const el = document.createElement("div");
    el.className = "flower-item";
    const size = 16 + Math.random() * 22;
    const flowerTpl = flowers[Math.floor(Math.random() * flowers.length)];
    const pal = palettes[Math.floor(Math.random() * palettes.length)];
    const svg = flowerTpl
      .replace(/VAR/g, Math.round(size))
      .replace(/COLOR1/g, pal.c1)
      .replace(/COLOR2/g, pal.c2);
    el.innerHTML = svg;

    const x = Math.random() * 97;
    const y = Math.random() * 100;
    const dur = 14 + Math.random() * 18;
    const delay = -Math.random() * 20;
    const drift = (Math.random() - 0.5) * 160;

    el.style.cssText = `
      left:${x}vw; top:${y}vh;
      animation-duration:${dur}s;
      animation-delay:${delay}s;
      --fdrift:${drift}px;
    `;
    layer.appendChild(el);
  }
})();

/* ===== FLOATING SPARKLES ===== */
(function initSparkles() {
  const layer = document.getElementById("sparkleLayer");
  if (!layer) return;

  const SPARKLE_COUNT = 22;
  const sparkles = [];

  const symbols = ["✦", "✧", "◈", "⬡", "·", "✦", "✧"];
  const colors = [
    "rgba(180,150,240,0.55)", // lavender
    "rgba(201,169,110,0.5)", // gold
    "rgba(210,185,255,0.45)", // pale violet
    "rgba(240,200,100,0.4)", // warm gold
    "rgba(160,130,230,0.38)", // iris
    "rgba(230,175,200,0.4)", // blush
  ];

  for (let i = 0; i < SPARKLE_COUNT; i++) {
    const el = document.createElement("span");
    el.className = "sparkle-item";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size = 10 + Math.random() * 14;
    const x = Math.random() * 98;
    const y = Math.random() * 100;
    const dur = 6 + Math.random() * 10;
    const delay = -Math.random() * 12;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const drift = (Math.random() - 0.5) * 120;

    el.style.cssText = `
      left:${x}vw; top:${y}vh;
      font-size:${size}px;
      color:${color};
      animation-duration:${dur}s;
      animation-delay:${delay}s;
      --drift:${drift}px;
    `;
    layer.appendChild(el);
    sparkles.push(el);
  }
})();

/* ===== CUSTOM CURSOR ===== */
const dot = document.getElementById("cursorDot");
const ring = document.getElementById("cursorRing");
let mx = 0,
  my = 0,
  rx = 0,
  ry = 0;

document.addEventListener("mousemove", (e) => {
  mx = e.clientX;
  my = e.clientY;
  dot.style.left = mx + "px";
  dot.style.top = my + "px";
});
(function animCursor() {
  rx += (mx - rx) * 0.12;
  ry += (my - ry) * 0.12;
  ring.style.left = rx + "px";
  ring.style.top = ry + "px";
  requestAnimationFrame(animCursor);
})();
document
  .querySelectorAll(
    "a, button, .q-card, .sk-card, .proj-card, .cert-card, .pol",
  )
  .forEach((el) => {
    el.addEventListener("mouseenter", () => {
      ring.style.width = "58px";
      ring.style.height = "58px";
      ring.style.borderColor = "rgba(201,169,110,0.65)";
    });
    el.addEventListener("mouseleave", () => {
      ring.style.width = "34px";
      ring.style.height = "34px";
      ring.style.borderColor = "rgba(201,169,110,0.45)";
    });
  });

/* ===== REVEAL ON SCROLL ===== */
const revealEls = document.querySelectorAll("[data-reveal]");
const revObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((e, i) => {
      if (e.isIntersecting)
        setTimeout(() => e.target.classList.add("in"), i * 80);
    });
  },
  { threshold: 0.1, rootMargin: "0px 0px -50px 0px" },
);
revealEls.forEach((el) => revObs.observe(el));
window.addEventListener("load", () => {
  revealEls.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight)
      setTimeout(() => el.classList.add("in"), 150);
  });
});

/* ===== NAVBAR SCROLL ===== */
const navbar = document.getElementById("navbar");
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 60);
  backTop.classList.toggle("show", window.scrollY > 400);
  const sections = document.querySelectorAll("section[id]");
  let cur = "";
  sections.forEach((s) => {
    if (window.scrollY >= s.offsetTop - 140) cur = s.id;
  });
  document.querySelectorAll(".nav-links a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + cur);
  });
});

/* ===== HAMBURGER ===== */
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
hamburger.addEventListener("click", () => mobileMenu.classList.toggle("open"));
function closeMobile() {
  mobileMenu.classList.remove("open");
}

/* ===== DARK TOGGLE ===== */
const darkBtn = document.getElementById("darkToggle");
let dark = false;
darkBtn.addEventListener("click", () => {
  dark = !dark;
  document.body.classList.toggle("dark", dark);
  darkBtn.innerHTML = dark
    ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
    : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
});

/* ===== PROJECT CAROUSEL ===== */
(function initProjCarousel() {
  const allCards = [...document.querySelectorAll(".proj-card")];
  const carousel = document.querySelector(".proj-carousel");
  const track = document.querySelector(".proj-track");
  const dotsWrap = document.querySelector(".proj-dots");
  const prevBtn = document.getElementById("projPrev");
  const nextBtn = document.getElementById("projNext");
  const filterBtns = document.querySelectorAll(".pf-btn");
  const CARDS_PER_SLIDE = () =>
    window.innerWidth <= 480 ? 1 : window.innerWidth <= 1024 ? 2 : 4;

  let currentFilter = "all";
  let currentSlide = 0;
  let slides = [];

  function getVisibleCards() {
    return allCards.filter(
      (c) => currentFilter === "all" || c.dataset.cat === currentFilter,
    );
  }

  function buildSlides() {
    const per = CARDS_PER_SLIDE();
    const cards = getVisibleCards();
    track.innerHTML = "";
    dotsWrap.innerHTML = "";
    slides = [];

    if (cards.length === 0) {
      const empty = document.createElement("div");
      empty.className = "proj-slide";
      empty.style.cssText =
        "display:flex;align-items:center;justify-content:center;padding:60px;color:var(--text-4);font-size:14px;min-width:100%;";
      empty.textContent = "No projects in this category yet.";
      track.appendChild(empty);
      slides = [empty];
      updateNav();
      return;
    }

    for (let i = 0; i < cards.length; i += per) {
      const slide = document.createElement("div");
      slide.className = "proj-slide";
      cards.slice(i, i + per).forEach((c) => {
        c.classList.remove("hidden");
        slide.appendChild(c.cloneNode(true));
      });
      track.appendChild(slide);
      slides.push(slide);

      const dot = document.createElement("div");
      dot.className = "proj-dot" + (slides.length - 1 === 0 ? " active" : "");
      dot.addEventListener("click", () => goTo(slides.indexOf(slide)));
      dotsWrap.appendChild(dot);
    }
    currentSlide = 0;
    goTo(0);
  }

  function goTo(i) {
    currentSlide = Math.max(0, Math.min(i, slides.length - 1));
    track.style.transform = `translateX(-${currentSlide * 100}%)`;
    document
      .querySelectorAll(".proj-dot")
      .forEach((d, idx) => d.classList.toggle("active", idx === currentSlide));
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide === slides.length - 1;
  }

  function updateNav() {
    prevBtn.disabled = currentSlide === 0;
    nextBtn.disabled = currentSlide >= slides.length - 1;
  }

  prevBtn.addEventListener("click", () => goTo(currentSlide - 1));
  nextBtn.addEventListener("click", () => goTo(currentSlide + 1));

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      buildSlides();
    });
  });

  window.addEventListener("resize", buildSlides);
  buildSlides();
})();

/* ===== CERTIFICATE AUTO-SCROLL — handled by CSS animation (certScroll keyframe) ===== */
/* Pause on hover is handled by CSS .cert-marquee-wrap:hover .cert-marquee-track { animation-play-state:paused } */

/* ===== CV MODAL ===== */
document.querySelectorAll(".cv-trigger").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    document.getElementById("cvModal").classList.add("open");
    document.getElementById("modalBackdrop").classList.add("open");
  });
});
function closeCvModal() {
  document.getElementById("cvModal").classList.remove("open");
  document.getElementById("modalBackdrop").classList.remove("open");
}

/* ===== CERTIFICATE LIGHTBOX ===== */
const certData = {
  "cert-ihc": {
    title: "Certificate of Appreciation — IHC PT Bakti Timah Medika",
    img: "assets/certificate/sertf-internship.jpeg",
  },
  "cert-digitalskola": {
    title: "Skola Talk #114 — VA Social Media · DigitalSkola (Aug 2025)",
    img: "assets/certificate/vasosmed.png",
  },
  "cert-gdg": {
    title:
      "Talk Series #5: Integrating Embedded Systems · Google Developer Group",
    img: "assets/certificate/gdg.png",
  },
  "cert-sinaukoding": {
    title: "Webinar #22 Sinau Koding — Etika Ngoding di Era AI (Sep 11, 2025)",
    img: "assets/certificate/sinau.png",
    note: "Certificate ID: 00/WB/OL/20250911/50 · Sinau Koding Academy",
  },
  "cert-bima": {
    title:
      "Trik Cepat Menyusun Systematic Literature Review dengan AI · Sep 18, 2025",
    img: "assets/certificate/bima.png",
    note: "Certificate of Achievement · Bima Nusantara Publisher · E005-036/Bima Nusantara Publisher/IX/2025",
  },
};

function openCert(id, clickedEl) {
  const data = certData[id];
  if (!data) return;
  const lb = document.getElementById("certLightbox");
  const title = document.getElementById("certLbTitle");
  const content = document.getElementById("certLbContent");
  title.textContent = data.title;

  // Try to get image src from the clicked card element first
  let imgSrc = null;
  if (clickedEl) {
    const img = clickedEl.querySelector(".cert-img-wrap img");
    if (img && img.src && !img.src.endsWith("/")) imgSrc = img.src;
  }
  // Fallback to certData img path
  if (!imgSrc && data.img) imgSrc = data.img;

  if (imgSrc) {
    content.innerHTML = `
      <img src="${imgSrc}" alt="${data.title}" style="width:100%;height:auto;display:block;border-radius:8px;">
      ${data.note ? `<p style="text-align:center;font-size:12px;color:var(--text-4);padding:12px 16px 0;">${data.note}</p>` : ""}
    `;
  } else {
    content.innerHTML = `
      <div style="padding:48px 36px;background:linear-gradient(135deg,var(--primary-ghost),var(--gold-pale));text-align:center;min-height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;">
        <div style="font-size:60px;">🎓</div>
        <h4 style="font-family:'Playfair Display',serif;font-size:18px;color:var(--navy);max-width:520px;line-height:1.4;">${data.title}</h4>
        ${data.note ? `<p style="font-size:13px;color:var(--text-3);">${data.note}</p>` : ""}
        <p style="font-size:12px;color:var(--text-4);margin-top:4px;">Add the certificate image to assets/certificates/ to display it here.</p>
      </div>`;
  }
  lb.classList.add("open");
}
function closeCert() {
  document.getElementById("certLightbox").classList.remove("open");
}
document.getElementById("certLightbox").addEventListener("click", function (e) {
  if (e.target === this) closeCert();
});

/* ===== HERO PHOTO FALLBACK ===== */
const heroPhoto = document.getElementById("heroPhoto");
if (heroPhoto) {
  heroPhoto.addEventListener("error", () =>
    heroPhoto.closest(".photo-frame").classList.add("no-img"),
  );
}
