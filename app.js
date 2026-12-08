/* ==========================================================================
   Interactive Engine & UI Functionality — Nikhil Bhojwani Portfolio
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initCustomCursor();
  renderProjects();
  initDynamicGlow();
  initHeroParallax();
  initTimelineAnimation();
  initScrollAnimations();
  initMobileNav();
  initEmailClipboard();
  initHeaderHide();
  initFaqAccordion();
  initInteractiveCardSpotlights();
  initProjectFilterTabs();
  initKeyboardShortcuts();
  initMultilingualMascot();
  initCraftCards();
  initPlayStationSymbols();
  initAstroGuide();
  
  // Clean up any old identity mode attributes
  document.documentElement.removeAttribute("data-mode");
  localStorage.removeItem("identityMode");
});

/* --- Theme Management --- */
function initTheme() {
  const toggleBtn = document.getElementById("themeToggle");
  const storedTheme = localStorage.getItem("theme");
  
  // Default to PlayStation 5 three-canvas mode
  let currentTheme = storedTheme || "ps5";
  document.documentElement.setAttribute("data-theme", currentTheme);
  
  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      let activeTheme = document.documentElement.getAttribute("data-theme");
      let nextTheme = activeTheme === "light" ? "ps5" : "light";
      
      document.documentElement.setAttribute("data-theme", nextTheme);
      localStorage.setItem("theme", nextTheme);
      showToast(nextTheme === "ps5" ? "🎮 PS5 Cinematic Mode (Press T)" : "☀️ Light Contrast Mode (Press T)");
    });
  }
}

/* --- Interactive Custom Cursor --- */
function initCustomCursor() {
  const cursor = document.querySelector(".custom-cursor");
  const ring = document.querySelector(".custom-cursor-ring");
  const glow = document.querySelector(".cursor-gradient-glow");
  
  if (!cursor || !ring) return;
  
  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;
  let glowX = 0, glowY = 0;
  
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Immediate cursor position
    cursor.style.left = mouseX + "px";
    cursor.style.top = mouseY + "px";
    
    if (glow) {
      glow.style.opacity = "1";
    }
  });
  
  document.addEventListener("mouseleave", () => {
    if (glow) {
      glow.style.opacity = "0";
    }
  });
  
  // Smooth trailing ring and glow animation
  function animateCursorElements() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    
    if (glow) {
      glowX += (mouseX - glowX) * 0.08;
      glowY += (mouseY - glowY) * 0.08;
      glow.style.left = glowX + "px";
      glow.style.top = glowY + "px";
    }
    
    requestAnimationFrame(animateCursorElements);
  }
  animateCursorElements();
  
  // Custom Hover States
  const hoverTargets = document.querySelectorAll("a, button, .interactive-card, .stack-card, .research-card");
  hoverTargets.forEach(target => {
    target.addEventListener("mouseenter", () => {
      document.body.classList.add("cursor-hover");
    });
    target.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-hover");
    });
  });

  // Cursor Word Hover Light Effect on Text
  const textElements = document.querySelectorAll("p, h1, h2, h3, h4, span, li");
  textElements.forEach(el => {
    // Skip if it's already an interactive target or inside one to preserve click cursors
    if (el.tagName === 'A' || el.closest('a') || el.closest('button') || el.closest('.interactive-card') || el.closest('.stack-card') || el.closest('.research-card')) return;

    el.addEventListener("mouseenter", () => {
      document.body.classList.add("cursor-word-hover");
    });
    el.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-word-hover");
    });
  });
}

/* --- Dynamic Projects Rendering & Anushka-Inspired Work Shelves --- */
let activeShelfIndex = 0;
let activeLabsShelfIndex = 0;
let bestProjectsCache = [];
let labsProjectsCache = [];

function setOpenShelfItem(listId, index) {
  const shelfItems = document.querySelectorAll(`#${listId} .ps-shelf-item`);
  if (!shelfItems.length) return;
  const nextIdx = (index + shelfItems.length) % shelfItems.length;
  if (listId === "workShelfList") activeShelfIndex = nextIdx;
  if (listId === "labsShelfList") activeLabsShelfIndex = nextIdx;

  shelfItems.forEach((item, i) => {
    const isOpen = i === nextIdx;
    item.classList.toggle("is-open", isOpen);
    const spine = item.querySelector(".ps-shelf-spine");
    if (spine) spine.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

function buildShelfList(listEl, listId, items, contextMap) {
  if (!listEl || !items.length) return;
  listEl.innerHTML = "";

  items.forEach((proj, idx) => {
    const li = document.createElement("li");
    li.className = `ps-shelf-item${idx === 0 ? " is-open" : ""}`;
    li.setAttribute("data-item", idx);

    const isVideo = proj.cover && (proj.cover.endsWith(".mp4") || proj.cover.endsWith(".webm"));
    const tagsHtml = proj.tags.map(tag => `<span class="tag-badge">${tag}</span>`).join("");
    const contextLine = contextMap[proj.id] || proj.role;

    const primaryCtaText = proj.hasCaseStudy ? "Read the case study →" : "Explore project →";
    const liveBtnHtml = proj.link && proj.link !== "#" && proj.link !== ""
      ? `<a href="${proj.link}" target="_blank" rel="noopener" class="ps-shelf-btn-outline">Visit Live ↗</a>`
      : "";
    const mediumBtnHtml = proj.mediumLink
      ? `<a href="${proj.mediumLink}" target="_blank" rel="noopener" class="ps-shelf-btn-outline">Medium ↗</a>`
      : "";

    li.innerHTML = `
      <button class="ps-shelf-spine" type="button" aria-expanded="${idx === 0 ? "true" : "false"}">
        <span class="ps-shelf-num">${proj.id}</span>
        <span class="ps-shelf-spine-name">${proj.title}</span>
        <span class="ps-shelf-dot" aria-hidden="true"></span>
      </button>
      <div class="ps-shelf-panel">
        <div class="ps-shelf-text">
          <div class="ps-shelf-context">
            <span>${proj.id}</span>
            <span>·</span>
            <span>${contextLine}</span>
          </div>
          <h3 class="ps-shelf-title">${proj.title}</h3>
          <p class="ps-shelf-desc">${proj.description}</p>
          <div class="ps-shelf-tags">
            ${proj.metric ? `<span class="project-metric-badge" style="margin-bottom:0;">${proj.metric}</span>` : ""}
            ${tagsHtml}
          </div>
          <div class="ps-shelf-actions">
            <button type="button" class="btn btn-ps-primary ps-shelf-case-btn">${primaryCtaText}</button>
            ${mediumBtnHtml}
            ${liveBtnHtml}
          </div>
        </div>
        <div class="ps-shelf-media">
          ${isVideo
            ? `<video src="${proj.cover}" autoplay loop muted playsinline></video>`
            : `<img src="${proj.cover}" alt="${proj.title}" loading="lazy">`
          }
        </div>
      </div>
    `;

    li.querySelector(".ps-shelf-spine").addEventListener("click", () => {
      setOpenShelfItem(listId, idx);
    });

    const handleOpen = () => {
      if (!proj.hasCaseStudy && proj.link && proj.link !== "#" && proj.link !== "") {
        window.open(proj.link, "_blank", "noopener,noreferrer");
      } else {
        openProjectModal(proj);
      }
    };

    li.querySelector(".ps-shelf-case-btn").addEventListener("click", handleOpen);
    li.querySelector(".ps-shelf-media").addEventListener("click", handleOpen);

    listEl.appendChild(li);
  });
}

function renderProjectMarquee() {
  const track = document.getElementById("projectMarqueeTrack");
  if (!track || typeof projects === "undefined") return;
  track.innerHTML = "";

  // Duplicate projects twice for a seamless infinite circular loop
  const loopItems = [...projects, ...projects];
  loopItems.forEach((proj) => {
    const isVideo = proj.cover && (proj.cover.endsWith(".mp4") || proj.cover.endsWith(".webm"));
    const card = document.createElement("div");
    card.className = "marquee-card";
    card.style.cursor = "pointer";
    card.innerHTML = `
      <div class="card-speech-bubble">${proj.title}</div>
      ${isVideo
        ? `<video src="${proj.cover}" autoplay loop muted playsinline></video>`
        : `<img src="${proj.cover}" alt="${proj.title}" loading="lazy">`
      }
    `;
    card.addEventListener("click", () => {
      if (!proj.hasCaseStudy && proj.link && proj.link !== "#" && proj.link !== "") {
        window.open(proj.link, "_blank", "noopener,noreferrer");
      } else {
        openProjectModal(proj);
      }
    });
    track.appendChild(card);
  });
}

function renderProjects() {
  const bestGrid = document.getElementById("bestWorksGrid");
  const labsGrid = document.getElementById("labsGrid");

  if (typeof projects === "undefined") return;

  renderProjectMarquee();

  if (bestGrid) bestGrid.innerHTML = "";
  if (labsGrid) labsGrid.innerHTML = "";

  projects.forEach((proj) => {
    const card = document.createElement("div");
    card.className = "project-card reveal interactive-card fade-in";

    const tagsHtml = proj.tags.map(tag => `<span class="tag-badge">${tag}</span>`).join("");
    const actionBtnHtml = `
      <button class="project-action-btn" aria-label="Open project case study">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
        </svg>
      </button>
    `;

    const categoryLabel = proj.category === "best" ? "Product Design" : "Frontend & Visual";
    const isVideo = proj.cover && (proj.cover.endsWith(".mp4") || proj.cover.endsWith(".webm") || proj.cover.endsWith(".mov"));

    card.innerHTML = `
      <div class="project-cover-container">
        ${isVideo
          ? `<video class="project-cover-img" src="${proj.cover}" autoplay loop muted playsinline></video>`
          : `<img class="project-cover-img" src="${proj.cover}" alt="${proj.title} Cover Image" loading="lazy">`
        }
      </div>
      <div class="project-card-info">
        ${proj.metric ? `<div class="project-metric-badge">${proj.metric}</div>` : ""}
        <span class="project-category-meta">${categoryLabel}</span>
        <div class="project-title-row">
          <h3 class="project-title">${proj.title}</h3>
          ${actionBtnHtml}
        </div>
        <p class="project-description">${proj.description}</p>
        <div class="project-tags">${tagsHtml}</div>
      </div>
    `;

    card.addEventListener("click", () => {
      if (!proj.hasCaseStudy && proj.link && proj.link !== "#" && proj.link !== "") {
        window.open(proj.link, "_blank", "noopener,noreferrer");
      } else {
        openProjectModal(proj);
      }
    });

    card.addEventListener("mouseenter", () => {
      document.body.classList.add("cursor-view");
    });
    card.addEventListener("mouseleave", () => {
      document.body.classList.remove("cursor-view");
    });

    if (proj.category === "best" && bestGrid) {
      bestGrid.appendChild(card);
    } else if (proj.category === "labs" && labsGrid) {
      labsGrid.appendChild(card);
    }
  });

  // Initialize 3D Perspective Tilt & Spotlight card coordinates
  init3DTilt();
  initInteractiveCardSpotlights();
}

/* --- Project Case Study Modal --- */
function openProjectModal(project) {
  const modal = document.getElementById("projectModal");
  if (!modal) return;
  
  let tagsHtml = project.tags.map(tag => `<span class="tag-badge">${tag}</span>`).join("");
  if (project.metric) {
    tagsHtml = `<span class="project-metric-badge" style="margin-bottom: 0;">${project.metric}</span>` + tagsHtml;
  }
  
  modal.querySelector(".modal-header-meta").innerText = `${project.id} // CASE STUDY`;
  modal.querySelector(".modal-title").innerText = project.title;
  modal.querySelector(".modal-tags").innerHTML = tagsHtml;
  
  // Fill meta values
  modal.querySelector("#modalRole").innerText = project.role;
  modal.querySelector("#modalTimeline").innerText = project.timeline;
  
  let contextText = "Client / Platform Design";
  if (project.title.includes("MediSetu")) {
    contextText = "Healthcare & Clinical Systems";
  } else if (project.title.includes("Paper")) {
    contextText = "Fintech & Paper Trading Platform";
  } else if (project.title.includes("Sakarwal")) {
    contextText = "Medical Branding & SEO Pipelines";
  } else if (project.title.includes("Élixir")) {
    contextText = "Luxury E-Commerce & Canvas Design";
  } else if (project.title.includes("tickit")) {
    contextText = "Utility Product Design";
  }
  modal.querySelector("#modalContext").innerText = contextText;
  
  // Custom rich narrative text blocks depending on target
  let contentHtml = "";
  if (project.title.includes("MediSetu")) {
    contentHtml = `
      <p>MediSetu is a critical digital healthcare pipeline designed to connect local patients in Jaipur with expert dermatological and clinical consultation services.</p>
      <p>As the Lead Product Designer on this project, the goal was to craft a zero-friction interface that enables users of all age brackets and technical proficiencies to securely book appointments, upload medical files/symptoms, and consult with doctors.</p>
      <p><strong>Key Objectives Accomplished:</strong></p>
      <ul>
        <li>Completed end-to-end Figma workflows mapping the user journey.</li>
        <li>Conducted research with 20+ local patients to isolate friction points.</li>
        <li>Engineered a unified design system that decreased time-to-book by 45%.</li>
      </ul>
    `;
  } else if (project.title.includes("Paper")) {
    contentHtml = `
      <p>Paperbull is a modern paper trading and investment learning platform designed to simplify stock market learning, portfolio tracking, and financial analytics for traders and investors.</p>
      <p>As the Lead Product Designer, I crafted an intuitive, zero-friction interface featuring real-time market data visualizers, clear transaction flows, and modular design components built to enhance user confidence and financial literacy.</p>
      <p><strong>Key Highlights & Case Study Outcomes:</strong></p>
      <ul>
        <li>Designed end-to-end trading screens, portfolio dashboards, and watchlists.</li>
        <li>Published an in-depth UX Case Study on Medium analyzing fintech onboarding heuristics.</li>
        <li>Created a scalable, high-feasibility design system tailored for rapid market interactions.</li>
      </ul>
    `;
  } else if (project.title.includes("tickit")) {
    contentHtml = `
      <p>tickit is an elegant, micro-interaction driven task tracker built to counter standard productivity app fatigue. The application focuses heavily on haptic-like animations and minimal UI patterns.</p>
      <p>The system leverages local storage triggers to store schedules, micro-routines, and progress records. Key animations were drafted in Framer to guarantee natural fluid transitions.</p>
    `;
  } else if (project.title.includes("Sakarwal")) {
    contentHtml = `
      <p>A multi-page clinical website developed for Dr. Sanjay Sakarwal, the top-rated dermatologist in Jaipur, operating at Arsh Polyclinic.</p>
      <p>The platform enables patients to explore over 13 dermatological treatments, check clinic timings, review patient testimonials, and submit direct appointment requests via an interactive database form.</p>
      <p><strong>Highlights:</strong></p>
      <ul>
        <li>Integrated localized schema markup tags to maximize local SEO placement.</li>
        <li>Designed a fully responsive layout using lightweight Vanilla CSS structure.</li>
        <li>Engineered a custom appointment-booking request pipeline.</li>
      </ul>
    `;
  } else if (project.title.includes("Élixir")) {
    contentHtml = `
      <p>L'Élixir de Rose is an award-winning premium skincare landing page concept designed for a luxurious rose-infused product line.</p>
      <p>The interface leverages scrolling-video canvas techniques to scrub and animate liquid rose particles as the consumer scrolls down the page, creating an elite interactive branding statement.</p>
      <p><strong>Highlights:</strong></p>
      <ul>
        <li>Fluid layout optimized for high-refresh-rate desktop displays.</li>
        <li>Immersive scroll narrative with responsive typography systems.</li>
        <li>Smooth micro-animations using custom keyframe easing profiles.</li>
      </ul>
    `;
  } else {
    contentHtml = `
      <p>A high-fidelity mockup concept focusing on brand strategy and visual redesign. The project targets optimized responsive interfaces and high visual punch to maximize conversion rates.</p>
      <p>Designed using custom visual styles in Figma and Spline to construct beautiful, interactive elements that draw consumer attention directly onto key product narratives.</p>
    `;
  }
  
  // Inject Medium CTA if the project has a mediumLink
  if (project.mediumLink) {
    contentHtml += `
      <div class="modal-medium-cta" style="margin-top: 40px; text-align: center;">
        <a href="${project.mediumLink}" target="_blank" rel="noopener" class="btn btn-primary" style="display: inline-flex; align-items: center; justify-content: center; width: 100%; gap: 12px; padding: 18px 0; border-radius: 8px;">
          <svg style="width: 22px; height: 22px; fill: currentColor;" viewBox="0 0 24 24">
            <path d="M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zm7.42 0c0 3.54-1.51 6.42-3.38 6.42-1.87 0-3.39-2.88-3.39-6.42s1.52-6.42 3.39-6.42 3.38 2.88 3.38 6.42zM24 12c0 3.17-.53 5.75-1.19 5.75-.66 0-1.19-2.58-1.19-5.75s.53-5.75 1.19-5.75c.66 0 1.19 2.58 1.19 5.75z"/>
          </svg>
          Read Full Case Study on Medium
        </a>
      </div>
    `;
  }
  
  // Inject Live Link CTA if the project has a live link
  if (project.link && project.link !== "#" && project.link !== "") {
    contentHtml += `
      <div class="modal-live-cta" style="margin-top: 24px; text-align: center;">
        <a href="${project.link}" target="_blank" rel="noopener" class="btn btn-secondary" style="display: inline-flex; align-items: center; justify-content: center; width: 100%; gap: 12px; padding: 18px 0; border-radius: 8px; border: 1px solid var(--border);">
          <svg style="width: 22px; height: 22px;" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          Visit Live Website
        </a>
      </div>
    `;
  }
  
  modal.querySelector(".modal-desc-content").innerHTML = contentHtml;
  
  // Show modal
  modal.classList.add("active");
  document.body.style.overflow = "hidden"; // Lock background scroll
  
  // Cursor corrections
  document.body.classList.remove("cursor-view");
}
 
window.closeProjectModal = function() {
  const modal = document.getElementById("projectModal");
  if (!modal) return;
  modal.classList.remove("active");
  document.body.style.overflow = ""; // Restore background scroll
};

/* --- Scroll-triggered reveals --- */
function initScrollAnimations() {
  const reveals = document.querySelectorAll(".reveal");
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
        observer.unobserve(entry.target); // Trigger only once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  });
  
  reveals.forEach(el => revealObserver.observe(el));
  
  // Trigger check on load for elements already in viewport
  setTimeout(() => {
    document.querySelectorAll(".reveal").forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add("active");
      }
    });
  }, 100);
}

/* --- Mobile Nav Toggle --- */
function initMobileNav() {
  const toggle = document.getElementById("mobileToggle");
  const menu = document.getElementById("navMenu");
  
  if (!toggle || !menu) return;
  
  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
  });
  
  // Close menu when clicking nav links
  menu.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
    });
  });
}

/* --- Email Clipboard Handler --- */
function initEmailClipboard() {
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailText = "bhojwaninikhil12@gmail.com";
  
  if (!copyBtn) return;
  
  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText(emailText).then(() => {
      // Add visual feedback
      copyBtn.classList.add("copied");
      showToast("✓ Copied bhojwaninikhil12@gmail.com to clipboard!");
      setTimeout(() => {
        copyBtn.classList.remove("copied");
      }, 2000);
    }).catch(err => {
      console.error("Failed to copy text: ", err);
      showToast("Email: bhojwaninikhil12@gmail.com");
    });
  });
}

/* --- Smart Header Hiding (Scroll Down Hide, Scroll Up Show) --- */
function initHeaderHide() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  
  let lastScrollY = window.scrollY;
  
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      if (window.scrollY > lastScrollY) {
        header.classList.add("hide");
      } else {
        header.classList.remove("hide");
      }
    } else {
      header.classList.remove("hide");
    }
    lastScrollY = window.scrollY;
  });
}

/* --- Mouse-Follow Ambient Glow Spotlight --- */
function initDynamicGlow() {
  const glow1 = document.querySelector(".ambient-glow-1");
  const glow2 = document.querySelector(".ambient-glow-2");
  
  if (!glow1 && !glow2) return;
  
  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  
  let glow1X = mouseX, glow1Y = mouseY;
  let glow2X = mouseX, glow2Y = mouseY;
  
  window.addEventListener("mousemove", (e) => {
    mouseX = e.clientX + window.scrollX;
    mouseY = e.clientY + window.scrollY;
  });
  
  function updateGlow() {
    glow1X += (mouseX - glow1X) * 0.04;
    glow1Y += (mouseY - glow1Y) * 0.04;
    
    const offsetTargetX = mouseX - 250;
    const offsetTargetY = mouseY + 150;
    glow2X += (offsetTargetX - glow2X) * 0.03;
    glow2Y += (offsetTargetY - glow2Y) * 0.03;
    
    // Scroll-linked parallax vertical drift offsets
    const scrollOffset = window.scrollY * 0.12;
    
    if (glow1) {
      glow1.style.transform = `translate3d(${glow1X - 300}px, ${glow1Y - 300 - scrollOffset}px, 0)`;
    }
    if (glow2) {
      glow2.style.transform = `translate3d(${glow2X - 300}px, ${glow2Y - 300 + scrollOffset}px, 0)`;
    }
    
    requestAnimationFrame(updateGlow);
  }
  
  if (glow1) {
    glow1.style.position = "absolute";
    glow1.style.top = "0px";
    glow1.style.left = "0px";
    glow1.style.margin = "0";
  }
  if (glow2) {
    glow2.style.position = "absolute";
    glow2.style.top = "0px";
    glow2.style.left = "0px";
    glow2.style.margin = "0";
  }
  
  updateGlow();
}

/* --- 3D Perspective Card Tilt handler --- */
function init3DTilt() {
  const cards = document.querySelectorAll(".project-card");
  if (!cards.length) return;
  
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const width = rect.width;
      const height = rect.height;
      
      const rotateX = -((y - height / 2) / (height / 2)) * 6;
      const rotateY = ((x - width / 2) / (width / 2)) * 6;
      
      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.015, 1.015, 1.015)`;
    });
    
    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    });
  });
}

/* --- Hero Graphic Mouse Parallax Tilt --- */
function initHeroParallax() {
  const container = document.querySelector(".mascot-container");
  if (!container) return;
  
  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth) - 0.5;
    const y = (e.clientY / window.innerHeight) - 0.5;
    
    container.style.transform = `translate3d(${x * 25}px, ${y * 25}px, 0) rotate(${x * 3}deg)`;
  });
}

/* --- Dynamic Connector Timeline Animation --- */
function initTimelineAnimation() {
  const timeline = document.querySelector(".timeline");
  if (!timeline) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const items = timeline.querySelectorAll(".timeline-item");
        items.forEach((item, idx) => {
          setTimeout(() => {
            item.classList.add("active");
          }, idx * 300);
        });
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });
  
  observer.observe(timeline);
}

/* --- FAQ Accordion Interactive Logic --- */
function initFaqAccordion() {
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
      const item = question.closest(".faq-item");
      const answer = item.querySelector(".faq-answer");
      const isExpanded = question.getAttribute("aria-expanded") === "true";
      
      // Close other open FAQ items for a clean accordion effect
      const allItems = document.querySelectorAll(".faq-item");
      allItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove("active");
          const otherQuestion = otherItem.querySelector(".faq-question");
          if (otherQuestion) otherQuestion.setAttribute("aria-expanded", "false");
          const otherAnswer = otherItem.querySelector(".faq-answer");
          if (otherAnswer) otherAnswer.style.maxHeight = null;
        }
      });

      // Toggle current item
      if (isExpanded) {
        question.setAttribute("aria-expanded", "false");
        item.classList.remove("active");
        answer.style.maxHeight = null;
      } else {
        question.setAttribute("aria-expanded", "true");
        item.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
}

/* --- Interactive Spotlight Glass Cards Coordinate Tracker --- */
function initInteractiveCardSpotlights() {
  const cards = document.querySelectorAll(".interactive-card");
  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });
}

/* ==========================================================================
   2026 Product Designer Trends: Interactive Features
   ========================================================================== */

/* 1. Interactive Project Filter Tabs (2026 Trend) */
function initProjectFilterTabs() {
  const filterTabs = document.querySelectorAll(".filter-tab-btn");
  const sectionBest = document.getElementById("work-best");
  const sectionLabs = document.getElementById("work-labs");
  const sectionDesigns = document.getElementById("work-designs");
  
  if (!filterTabs.length) return;
  
  filterTabs.forEach(tab => {
    tab.addEventListener("click", () => {
      filterTabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      
      const filter = tab.getAttribute("data-filter");
      
      if (filter === "all") {
        if (sectionBest) sectionBest.style.display = "block";
        if (sectionLabs) sectionLabs.style.display = "block";
        if (sectionDesigns) sectionDesigns.style.display = "block";
        showToast("Showing all 9 projects");
      } else if (filter === "best") {
        if (sectionBest) {
          sectionBest.style.display = "block";
          sectionBest.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        if (sectionLabs) sectionLabs.style.display = "none";
        if (sectionDesigns) sectionDesigns.style.display = "none";
        showToast("Filtered: Core UX & Healthcare Platforms");
      } else if (filter === "labs") {
        if (sectionBest) sectionBest.style.display = "none";
        if (sectionLabs) {
          sectionLabs.style.display = "block";
          sectionLabs.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        if (sectionDesigns) sectionDesigns.style.display = "none";
        showToast("Filtered: Frontend & Creative Labs");
      } else if (filter === "action") {
        if (sectionBest) sectionBest.style.display = "none";
        if (sectionLabs) sectionLabs.style.display = "none";
        if (sectionDesigns) {
          sectionDesigns.style.display = "block";
          sectionDesigns.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        showToast("Filtered: Visual Concepts & Prototypes");
      }
    });
  });
}

/* 3. Keyboard Accessibility Shortcuts (T for Theme, Esc for Modal) */
function initKeyboardShortcuts() {
  window.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.isContentEditable) return;
    if (e.key === "Escape") {
      closeProjectModal();
    }
  });
}

/* 4. Global Interactive Feedback Toast */
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("siteToast");
  if (!toast) return;
  
  toast.textContent = message;
  toast.classList.add("show");
  
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2400);
}

/* 5. Multilingual Mascot Greeting on Hover (Deadpool Avatar) */
const MASCOT_GREETINGS = [
  "Namaste! 🙏",
  "Hello! 👋",
  "Namaskara! 🙏",
  "Bonjour! 🥐",
  "¡Hola! ☀️",
  "Konnichiwa! 🌸",
  "Hallo! 🥨",
  "Ciao! 🍕",
  "Olá! 🌊",
  "Marhaban! 🌙"
];

let mascotGreetingIdx = 0;

function initMultilingualMascot() {
  const mascotContainer = document.querySelector(".mascot-container");
  const speechBubble = document.getElementById("mascotSpeechBubble");
  if (!mascotContainer || !speechBubble) return;

  mascotContainer.addEventListener("mouseenter", () => {
    mascotGreetingIdx = (mascotGreetingIdx + 1) % MASCOT_GREETINGS.length;
    speechBubble.textContent = MASCOT_GREETINGS[mascotGreetingIdx];
    speechBubble.classList.remove("bubble-pop");
    void speechBubble.offsetWidth; // Force animation restart
    speechBubble.classList.add("bubble-pop");
  });
}

/* 6. DualSense-Inspired Interactive Craft & Product Pillars Carousel */
const CRAFT_PILLARS = [
  {
    badge: "⚡ Easy to Use",
    metricNum: "-60%",
    metricLabel: "Drop-offs",
    title: "Make it Simple",
    desc: "No confusion, no dead ends — just flows that work the first time, every time.",
    insight: "At MediSetu, turned a 6-step booking process into 2 taps. Users loved it."
  },
  {
    badge: "📐 Consistent",
    metricNum: "100%",
    metricLabel: "Tokenized",
    title: "Build Design Systems",
    desc: "Every component built once, used everywhere. Consistent, clean, and dev-ready.",
    insight: "At Webknot, building a component system where every piece works perfectly together."
  },
  {
    badge: "🪄 Feels Alive",
    metricNum: "60 FPS",
    metricLabel: "Smooth Motion",
    title: "Small Details, Big Impact",
    desc: "The small moments — a smooth hover, a satisfying tap — make a great product feel human.",
    insight: "Every hover, tap, and transition is tuned to feel just right — nothing jarring, nothing slow."
  },
  {
    badge: "📊 Results-Driven",
    metricNum: "+42%",
    metricLabel: "Usability Score",
    title: "Design That Moves Numbers",
    desc: "Good design isn't just pretty — it gets more people to stay, click, and come back.",
    insight: "NextLeap trained me to connect every design decision to real business outcomes and user behavior."
  }
];

function initCraftCards() {
  const tabs = document.querySelectorAll(".ps-feature-tab");
  const dots = document.querySelectorAll("#craftDots .ps-dot");
  const prevBtn = document.getElementById("craftPrevBtn");
  const nextBtn = document.getElementById("craftNextBtn");
  const stageBadge = document.getElementById("stageBadge");
  const stageMetric = document.getElementById("stageMetric");
  const stageTitle = document.getElementById("stageTitle");
  const stageDesc = document.getElementById("stageDesc");
  const stageInsight = document.getElementById("stageInsight");

  if (!tabs.length || !stageTitle) return;

  let currentIndex = 0;

  function setPillar(index) {
    currentIndex = (index + CRAFT_PILLARS.length) % CRAFT_PILLARS.length;
    const data = CRAFT_PILLARS[currentIndex];

    tabs.forEach((tab, i) => {
      const isActive = i === currentIndex;
      tab.classList.toggle("active", isActive);
      tab.setAttribute("aria-selected", isActive ? "true" : "false");
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });

    if (stageBadge) stageBadge.textContent = data.badge;
    stageMetric.innerHTML = `<strong>${data.metricNum}</strong> ${data.metricLabel}`;
    stageTitle.textContent = data.title;
    stageDesc.textContent = data.desc;
    stageInsight.textContent = data.insight;
  }

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => setPillar(idx));
  });

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => setPillar(idx));
  });

  if (prevBtn) prevBtn.addEventListener("click", () => setPillar(currentIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => setPillar(currentIndex + 1));
}


/* 7. Playable PlayStation Symbols (△ ○ × □) Throughout the Site */
function playPSChime(freq) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!window._psAudioCtx) window._psAudioCtx = new AudioCtx();
    const ctx = window._psAudioCtx;
    if (ctx.state === "suspended") ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.45, ctx.currentTime + 0.09);

    gain.gain.setValueAtTime(0.06, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.17);
  } catch (e) {
    // Audio optional
  }
}

function spawnSymbolBurst(x, y) {
  const symbols = [
    { char: "△", color: "#34d399" },
    { char: "○", color: "#fb7185" },
    { char: "×", color: "#38bdf8" },
    { char: "□", color: "#e879f9" }
  ];

  for (let i = 0; i < 6; i++) {
    const s = symbols[i % symbols.length];
    const el = document.createElement("span");
    el.className = "ps-burst-particle";
    el.textContent = s.char;
    el.style.color = s.color;
    el.style.left = x + "px";
    el.style.top = y + "px";
    const angle = (Math.PI * 2 * i) / 6 + (Math.random() * 0.4 - 0.2);
    const dist = 42 + Math.random() * 34;
    el.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
    el.style.setProperty("--ty", `${Math.sin(angle) * dist}px`);
    el.style.setProperty("--rot", `${Math.round(Math.random() * 90 - 45)}deg`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 820);
  }
}

function initPlayStationSymbols() {
  const buttons = document.querySelectorAll("[data-ps-action]");
  if (!buttons.length) return;

  const freqMap = {
    craft: 523.25, // C5
    cycle: 587.33, // D5
    work: 659.25,  // E5
    labs: 783.99   // G5
  };

  buttons.forEach(btn => {
    btn.addEventListener("click", (e) => {
      const action = btn.getAttribute("data-ps-action");
      const rect = btn.getBoundingClientRect();
      const cx = e.clientX || rect.left + rect.width / 2;
      const cy = e.clientY || rect.top + rect.height / 2;

      spawnSymbolBurst(cx, cy);
      playPSChime(freqMap[action] || 587.33);

      if (action === "craft") {
        const craftSec = document.getElementById("craft");
        if (craftSec) craftSec.scrollIntoView({ behavior: "smooth", block: "start" });
        const nextBtn = document.getElementById("craftNextBtn");
        if (nextBtn) nextBtn.click();
        showToast("△ Jumped to Design Craft");
      } else if (action === "cycle") {
        const workSec = document.getElementById("work-best");
        if (workSec) workSec.scrollIntoView({ behavior: "smooth", block: "start" });
        setOpenShelfItem("workShelfList", activeShelfIndex + 1);
        const activeProj = bestProjectsCache[activeShelfIndex];
        if (activeProj) showToast(`○ Shelf ${activeProj.id}: ${activeProj.title}`);
      } else if (action === "work") {
        const workSec = document.getElementById("work-best");
        if (workSec) workSec.scrollIntoView({ behavior: "smooth", block: "start" });
        const activeProj = bestProjectsCache[activeShelfIndex];
        if (activeProj) {
          setTimeout(() => openProjectModal(activeProj), 350);
        }
      } else if (action === "labs") {
        const labsSec = document.getElementById("work-labs");
        if (labsSec) labsSec.scrollIntoView({ behavior: "smooth", block: "start" });
        setOpenShelfItem("labsShelfList", activeLabsShelfIndex + 1);
        const activeLab = labsProjectsCache[activeLabsShelfIndex];
        if (activeLab) showToast(`□ Creative Work ${activeLab.id}: ${activeLab.title}`);
      }
    });
  });
}

/* 8. Astro Bot Center-Stage Interactive Guide */
function initAstroGuide() {
  const trigger = document.getElementById("heroAstroTrigger");
  const overlay = document.getElementById("astroGuideOverlay");
  const closeBtn = document.getElementById("astroGuideClose");
  const msgEl = document.getElementById("astroGuideMessage");
  const promptBtns = document.querySelectorAll("[data-astro-prompt]");

  if (!overlay || !msgEl) return;

  const ASTRO_REPLIES = {
    welcome: "Hi, I'm Astro Bot! How can I help you explore Nikhil's portfolio?",
    about: "Nikhil Bhojwani is a Product Designer based in Jaipur & Bangalore. He previously worked as a Product Design Intern at Webknot Technologies and completed the NextLeap Product Design Fellowship — focused on making complex products feel effortless.",
    work: "Nikhil's flagship case studies include MediSetu (45% faster patient booking), tickit (98% focus retention), and Paperbull (featured Medium fintech UX study). Let me take you to Selected Work!",
    copied: "Copied! Nikhil's email is bhojwaninikhil12@gmail.com — feel free to reach out anytime."
  };

  let typeTimer = null;

  function typeMessage(text) {
    clearInterval(typeTimer);
    msgEl.textContent = "";
    let i = 0;
    typeTimer = setInterval(() => {
      msgEl.textContent += text.charAt(i);
      i++;
      if (i >= text.length) clearInterval(typeTimer);
    }, 16);
  }

  function openGuide() {
    overlay.classList.add("active");
    overlay.setAttribute("aria-hidden", "false");
    playPSChime(659.25);
    typeMessage(ASTRO_REPLIES.welcome);
  }

  function closeGuide() {
    overlay.classList.remove("active");
    overlay.setAttribute("aria-hidden", "true");
    clearInterval(typeTimer);
  }

  if (trigger) {
    trigger.addEventListener("click", (e) => {
      const rect = trigger.getBoundingClientRect();
      spawnSymbolBurst(e.clientX || rect.left + rect.width / 2, e.clientY || rect.top + rect.height / 2);
      openGuide();
    });
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGuide();
      }
    });
  }

  if (closeBtn) closeBtn.addEventListener("click", closeGuide);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeGuide();
  });

  promptBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      const prompt = btn.getAttribute("data-astro-prompt");
      playPSChime(783.99);
      if (prompt === "copy-email") {
        navigator.clipboard.writeText("bhojwaninikhil12@gmail.com").catch(() => {});
        typeMessage(ASTRO_REPLIES.copied);
        showToast("Email copied to clipboard");
      } else if (prompt === "work") {
        typeMessage(ASTRO_REPLIES.work);
        setTimeout(() => {
          const workSec = document.getElementById("work-best");
          if (workSec) {
            closeGuide();
            workSec.scrollIntoView({ behavior: "smooth", block: "start" });
          }
        }, 1600);
      } else {
        typeMessage(ASTRO_REPLIES[prompt] || ASTRO_REPLIES.welcome);
      }
    });
  });
}
