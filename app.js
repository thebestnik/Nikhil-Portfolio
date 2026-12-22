/* ==========================================================================
   Retro 1983 & Stranger Things Portfolio Engine — Nikhil Bhojwani
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  initSideNavScrollSpy();
  initUpsideDownToggle();
  initHawkinsComms();
  initEmailClipboard();
  initBackToTop();
  initKeyboardShortcuts();
});

/* --- Project Marquee (Infinite Circular Loop) --- */
function renderProjectMarquee() {
  const track = document.getElementById("projectMarqueeTrack");
  if (!track || typeof projects === "undefined") return;
  track.innerHTML = "";

  const loopItems = [...projects, ...projects];
  loopItems.forEach((proj) => {
    const isVideo = proj.cover && (proj.cover.endsWith(".mp4") || proj.cover.endsWith(".webm"));
    const card = document.createElement("div");
    card.className = "marquee-card";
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

/* --- Dynamic Projects Rendering --- */
function renderProjects() {
  const bestGrid = document.getElementById("bestWorksGrid");
  const labsGrid = document.getElementById("labsGrid");
  if (typeof projects === "undefined") return;

  renderProjectMarquee();

  if (bestGrid) bestGrid.innerHTML = "";
  if (labsGrid) labsGrid.innerHTML = "";

  projects.forEach((proj) => {
    const card = document.createElement("div");
    card.className = "project-card";

    const tagsHtml = proj.tags.map(tag => `<span class="tag-badge">${tag}</span>`).join("");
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
        <div class="project-title-row">
          <h3 class="project-title">${proj.title}</h3>
          <button class="project-action-btn" aria-label="Open project">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </button>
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

    if (proj.category === "best" && bestGrid) {
      bestGrid.appendChild(card);
    } else if (proj.category === "labs" && labsGrid) {
      labsGrid.appendChild(card);
    }
  });
}

/* --- Case Study Modal --- */
function openProjectModal(project) {
  const modal = document.getElementById("projectModal");
  if (!modal) return;

  let tagsHtml = project.tags.map(tag => `<span class="tag-badge">${tag}</span>`).join("");
  if (project.metric) {
    tagsHtml = `<span class="project-metric-badge" style="margin-bottom:0;">${project.metric}</span>` + tagsHtml;
  }

  modal.querySelector(".modal-header-meta").innerText = `${project.id} // CASE STUDY`;
  modal.querySelector(".modal-title").innerText = project.title;
  modal.querySelector(".modal-tags").innerHTML = tagsHtml;
  modal.querySelector("#modalRole").innerText = project.role;
  modal.querySelector("#modalTimeline").innerText = project.timeline;

  let contextText = "Client / Platform Design";
  if (project.title.includes("MediSetu")) contextText = "Healthcare & Clinical Systems";
  else if (project.title.includes("Paper")) contextText = "Fintech & Paper Trading Platform";
  else if (project.title.includes("Sakarwal")) contextText = "Medical Branding & SEO";
  else if (project.title.includes("Élixir")) contextText = "Luxury E-Commerce & Canvas";
  else if (project.title.includes("tickit")) contextText = "Utility Product Design";
  else if (project.title.includes("Groww")) contextText = "Fintech & Behavioral UX (NextLeap)";
  modal.querySelector("#modalContext").innerText = contextText;

  let contentHtml = `<p>${project.description}</p>`;
  if (project.title.includes("MediSetu")) {
    contentHtml = `
      <p>MediSetu is a digital healthcare platform designed to connect patients in Jaipur with clinical consultation services.</p>
      <p>As Lead Product Designer (Feb–Jun 2026), I crafted a clear interface enabling patients of all age groups to book appointments and consult doctors with minimal friction.</p>
      <ul>
        <li>Completed end-to-end Figma workflows mapping the patient journey.</li>
        <li>Conducted research with 20+ local patients to isolate booking friction.</li>
        <li>Built a unified design system that reduced time-to-book by 45%.</li>
      </ul>
    `;
  } else if (project.title.includes("Paper")) {
    contentHtml = `
      <p>Paperbull is a paper trading and investment learning platform designed to simplify stock market learning and portfolio tracking.</p>
      <ul>
        <li>Designed end-to-end trading screens, portfolio dashboards, and watchlists.</li>
        <li>Published an in-depth UX case study on Medium analyzing fintech onboarding.</li>
      </ul>
    `;
  } else if (project.title.includes("tickit")) {
    contentHtml = `
      <p>tickit is a minimal daily task tracker focused on clean visual hierarchy and distraction-free daily planning.</p>
    `;
  } else if (project.title.includes("Groww")) {
    contentHtml = `
      <p><strong>Groww × Steady</strong> is a NextLeap Product Design case study addressing why first-time Mutual Fund SIP investors panic and redeem at a loss the first time their portfolio turns red.</p>
      <p>Backed by 15+ survey responses and 10+ user interviews, I rejected forced 24-hour cooling locks and hidden losses in favor of a calm, reversible 6-screen in-app layer.</p>
      <ul>
        <li><strong>One-Tap Market Context:</strong> Replaced panic red with muted amber and an instant <em>Nifty 50 vs. Your Fund</em> comparison sheet so beginners see market-wide dips aren't fund failure.</li>
        <li><strong>Paper Loss Mirror &amp; Unit Math:</strong> Clarifies unrealised loss vs. real loss and how lower NAV buys more units, with a 1-tap <em>Skip to options</em> (zero forced delay).</li>
        <li><strong>Flexible Middle Paths:</strong> Added 1–3 month <em>Pause SIP</em> with reminders, custom <em>Step-Down/Up</em> previews, fact-only <em>Ask GR-1</em> AI Q&amp;A, and transparent exit-load &amp; STCG tax breakdowns.</li>
        <li><strong>Target Outcomes:</strong> ≥80% beginner confidence in control, +15–20% 6-month SIP continuity, and 0% blocked exits. <em>(Prototype optimized for iPhone 15 frame — Mutual Fund SIP flow)</em>.</li>
      </ul>
    `;
  }

  if (project.mediumLink) {
    contentHtml += `
      <div style="margin-top:24px;">
        <a href="${project.mediumLink}" target="_blank" rel="noopener" class="btn-retro-primary">Read Case Study on Medium ↗</a>
      </div>
    `;
  }
  if (project.link && project.link !== "#" && project.link !== "") {
    const isFigmaProto = project.link.includes("figma.com");
    const btnClass = project.mediumLink ? "btn-retro-ghost" : "btn-retro-primary";
    const btnLabel = isFigmaProto ? "View Live Figma Prototype ↗" : "Visit Live Website ↗";
    contentHtml += `
      <div style="margin-top:16px;">
        <a href="${project.link}" target="_blank" rel="noopener" class="${btnClass}">${btnLabel}</a>
      </div>
    `;
  }

  modal.querySelector(".modal-desc-content").innerHTML = contentHtml;
  modal.classList.add("active");
  document.body.style.overflow = "hidden";
}

window.closeProjectModal = function () {
  const modal = document.getElementById("projectModal");
  if (!modal) return;
  modal.classList.remove("active");
  document.body.style.overflow = "";
};

/* --- Sidebar Scroll Spy (Gliding Diamond Marker) --- */
function initSideNavScrollSpy() {
  const links = document.querySelectorAll(".side-nav-link");
  const sections = document.querySelectorAll("main .retro-sheet[id]");
  if (!links.length || !sections.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        links.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("data-section") === id);
        });
      }
    });
  }, { rootMargin: "-25% 0px -60% 0px" });

  sections.forEach((sec) => observer.observe(sec));
}

/* --- Upside Down Mode Toggle --- */
function initUpsideDownToggle() {
  const btn = document.getElementById("upsideDownToggle");
  const commsOutput = document.getElementById("hawkinsOutput");
  const statusEl = document.querySelector(".side-status");
  if (!btn) return;

  btn.addEventListener("click", () => {
    const isActive = document.body.classList.toggle("upside-down");
    btn.setAttribute("aria-pressed", isActive ? "true" : "false");

    if (statusEl) {
      statusEl.innerHTML = isActive
        ? '<span class="status-dot" aria-hidden="true"></span>In the Upside Down'
        : '<span class="status-dot" aria-hidden="true"></span>Open to new roles';
    }
    if (commsOutput) {
      commsOutput.textContent = isActive
        ? '"Welcome to the Upside Down." Signal static detected — all of Nikhil\'s work is still live below.'
        : '"Friends don\'t lie." Ask anything about Nikhil\'s work, background, or grab his email below.';
    }

    showToast(isActive ? "Entered the Upside Down" : "Returned to Hawkins 1983");
  });
}

/* --- Channel 11 // Quick Comms (Retro Walkie-Talkie) --- */
function initHawkinsComms() {
  const output = document.getElementById("hawkinsOutput");
  const btns = document.querySelectorAll("[data-comms]");
  if (!output || !btns.length) return;

  const replies = {
    about: "Nikhil Bhojwani is a Product Designer based in Jaipur & Bangalore. He previously interned at Webknot Technologies (Aug–Nov 2026), led MediSetu's UX (Feb–Jun 2026), and completed the NextLeap Fellowship.",
    work: "Taking you to Selected Work — featuring MediSetu (45% faster booking), tickit, Paperbull, and Groww × Steady.",
    copied: "Email copied: bhojwaninikhil12@gmail.com — Channel 11 standing by."
  };

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const action = btn.getAttribute("data-comms");
      if (action === "copy-email") {
        navigator.clipboard.writeText("bhojwaninikhil12@gmail.com").catch(() => {});
        output.textContent = replies.copied;
        showToast("Email copied to clipboard");
      } else if (action === "work") {
        output.textContent = replies.work;
        const workSec = document.getElementById("work-best");
        if (workSec) workSec.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        output.textContent = replies[action] || replies.about;
      }
    });
  });
}

/* --- Email Clipboard Handler --- */
function initEmailClipboard() {
  const copyBtn = document.getElementById("copyEmailBtn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", () => {
    navigator.clipboard.writeText("bhojwaninikhil12@gmail.com").catch(() => {});
    showToast("Email copied to clipboard");
  });
}

/* --- Back to Top Button --- */
function initBackToTop() {
  const btn = document.getElementById("backToTopBtn");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    btn.classList.toggle("visible", window.scrollY > 320);
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* --- Keyboard Shortcuts --- */
function initKeyboardShortcuts() {
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeProjectModal();
  });
}

/* --- Toast --- */
let toastTimeout;
function showToast(message) {
  const toast = document.getElementById("siteToast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2400);
}
