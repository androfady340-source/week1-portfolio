/* Andro Fady — Week 2: mobile menu, data-driven cards, and animations */

const projects = [
  {
    title: "VANTERA ERP",
    description: "An integrated ERP platform designed to streamline business management, resources, and daily operations.",
    tags: ["ERP"],
    image: "images/vantera-erp.png",
    alt: "Screenshot of the VANTERA ERP website homepage",
    link: "https://vantera-erp-eight.vercel.app/",
    detail: "vantera-erp.html"
  },
  {
    title: "DAWAMI",
    description: "A workforce management platform designed to organize employees, attendance, and daily business operations.",
    tags: ["Workforce"],
    image: "images/dawami.png",
    alt: "Screenshot of the DAWAMI website homepage",
    link: "https://dawami-woad.vercel.app/",
    detail: "dawami.html"
  },
  {
    title: "NOIR AUTO HAUS",
    description: "An automotive showroom website designed to present vehicles and provide a digital showroom experience.",
    tags: ["Showroom"],
    image: "images/noir-auto-haus.png",
    alt: "Screenshot of the NOIR AUTO HAUS website homepage",
    link: "https://noir-auto-haus.fadysgb2016.workers.dev",
    detail: "noir-auto-haus.html"
  }
];

const grid = document.querySelector("#projects-grid");
const filterBar = document.querySelector("#filter-bar");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

let activeFilter = "All";
let swapTimer;

if (grid && filterBar) {
  function renderFilters() {
    const categories = ["All", ...new Set(projects.flatMap(project => project.tags))];

    filterBar.innerHTML = categories.map(category => `
      <button class="filter-btn${category === activeFilter ? " is-active" : ""}" type="button"
              data-filter="${category}" aria-pressed="${category === activeFilter}">${category}</button>
    `).join("");
  }

  function buildCards(list) {
    return list.map(project => `
      <article class="project-card">
        <a class="project-preview" href="${project.detail}" aria-label="View details for ${project.title}">
          <img src="${project.image}" alt="${project.alt}" width="1400" height="829" loading="lazy">
        </a>
        <div class="project-body">
          <p class="project-tag">${project.tags.join(" / ")}</p>
          <h3 class="project-title">${project.title}</h3>
          <a class="project-link" href="${project.detail}">View Details <span aria-hidden="true">&#8599;</span></a>
        </div>
      </article>
    `).join("");
  }

  function renderProjects(filter = "All", animate = true) {
    activeFilter = filter;
    const matching = filter === "All"
      ? projects
      : projects.filter(project => project.tags.includes(filter));

    renderFilters();
    clearTimeout(swapTimer);

    if (!animate || reducedMotionQuery.matches) {
      grid.classList.remove("is-leaving");
      grid.innerHTML = buildCards(matching);
      init3DScrollDeck();
      return;
    }

    grid.classList.add("is-leaving");
    swapTimer = setTimeout(() => {
      grid.innerHTML = buildCards(matching);
      grid.classList.remove("is-leaving");
      grid.querySelectorAll(".project-card").forEach((card, index) => {
        card.style.animationDelay = index * 55 + "ms";
        card.classList.add("is-entering");
      });
      init3DScrollDeck();
    }, 180);
  }

  filterBar.addEventListener("click", event => {
    const button = event.target.closest(".filter-btn");
    if (button) {
      renderProjects(button.dataset.filter);
    }
  });

  /* 3D Scroll Deck Animation matching reference design */
  let scrollDeckBound = false;
  function init3DScrollDeck() {
    const gridEl = document.querySelector("#projects-grid");
    if (!gridEl || reducedMotionQuery.matches) return;

    const configs = [
      { x: -65, y: -25, rz: -11, rx: 14, ry: -8, z: 30 },
      { x: 65,  y: 0,   rz: 10,  rx: 10, ry: 8,  z: 0 },
      { x: -45, y: 25,  rz: -7,  rx: 12, ry: -6, z: -30 },
      { x: 50,  y: 50,  rz: 8,   rx: 8,  ry: 7,  z: -60 }
    ];

    let ticking = false;

    function updateCards() {
      const rect = gridEl.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const totalDist = windowHeight + rect.height;
      const currentPos = windowHeight - rect.top;
      let progress = currentPos / totalDist;
      progress = Math.max(0, Math.min(1, progress));

      const fanFactor = Math.sin(progress * Math.PI);
      const scaleFactor = Math.min(1, window.innerWidth / 700);

      const cards = gridEl.querySelectorAll(".project-card");
      cards.forEach((card, i) => {
        if (card.matches(":hover")) return;

        const cfg = configs[i % configs.length];
        const tx = (cfg.x * fanFactor * scaleFactor).toFixed(2);
        const ty = (cfg.y * fanFactor).toFixed(2);
        const rz = (cfg.rz * fanFactor).toFixed(2);
        const rx = (cfg.rx * fanFactor).toFixed(2);
        const ry = (cfg.ry * fanFactor).toFixed(2);
        const tz = (cfg.z * fanFactor).toFixed(2);

        card.style.transform = `perspective(1200px) translate3d(${tx}px, ${ty}px, ${tz}px) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`;
      });

      ticking = false;
    }

    function requestUpdate() {
      if (!ticking) {
        requestAnimationFrame(updateCards);
        ticking = true;
      }
    }

    if (!scrollDeckBound) {
      window.addEventListener("scroll", requestUpdate, { passive: true });
      window.addEventListener("resize", requestUpdate, { passive: true });
      scrollDeckBound = true;
    }

    updateCards();
  }

  renderProjects();
}

if (menuToggle && nav) {
  function closeMenu() {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  });

  nav.addEventListener("click", event => {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });
}

/* Word-by-word typing, then hide the three attention dots */
function startWordTyping(block, dots) {
  if (!block || !dots) return;

  const words = block.textContent.trim().split(/\s+/);

  if (reducedMotionQuery.matches) {
    dots.classList.add("is-done");
    return;
  }

  /* Keep every word in the DOM so the paragraph never reflows while typing. */
  block.textContent = "";
  const wordSpans = words.map((word, index) => {
    const span = document.createElement("span");
    span.className = "typed-word";
    span.textContent = word;
    block.append(span);
    if (index < words.length - 1) {
      block.append(document.createTextNode(" "));
    }
    return span;
  });

  /* 120ms per word, easing down to 60ms over the last 14 words so the end stays light. */
  const wordTimes = [];
  let time = Date.now() + 1100;
  wordSpans.forEach((_, index) => {
    wordTimes.push(time);
    const remaining = wordSpans.length - 1 - index;
    time += remaining < 14 ? 60 + Math.round((remaining / 14) * 60) : 120;
  });

  let shown = 0;
  dots.classList.add("is-typing");

  function finishTyping() {
    clearInterval(timer);
    clearTimeout(safety);
    wordSpans.forEach(span => span.classList.add("is-shown"));
    dots.classList.add("is-done");
  }

  const timer = setInterval(() => {
    const now = Date.now();
    while (shown < wordSpans.length && now >= wordTimes[shown]) {
      wordSpans[shown].classList.add("is-shown");
      shown += 1;
    }
    if (shown >= wordSpans.length) {
      finishTyping();
    }
  }, 50);

  const safety = setTimeout(finishTyping, wordTimes[wordTimes.length - 1] - Date.now() + 1200);
}

document.querySelectorAll("[data-type-text]").forEach(block => {
  startWordTyping(block, block.parentElement.querySelector(".typing-dots"));
});

/* Scroll reveal for sections and supporting details */
const revealItems = document.querySelectorAll("[data-reveal]");

if (revealItems.length && !reducedMotionQuery.matches) {
  document.documentElement.classList.add("has-reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealItems.forEach(item => {
      const siblings = [...item.parentElement.querySelectorAll("[data-reveal]")];
      const index = siblings.indexOf(item);
      if (index > 0) {
        item.style.setProperty("--reveal-delay", index * 70 + "ms");
      }
      observer.observe(item);
    });
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }
}

/* Week 3: GitHub repos + dark mode */
const GITHUB_USERNAME = "androfady340-source";
const reposGrid = document.querySelector("#repos-grid");
const languageFilter = document.querySelector("#language-filter");

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  const btn = document.querySelector("#theme-toggle");
  if (btn) btn.textContent = theme === "dark" ? "☀️" : "🌙";
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

const themeToggle = document.querySelector("#theme-toggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = document.body.classList.contains("dark") ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
  });
}

let allRepos = [];
async function loadRepos() {
  if (!reposGrid) return;
  reposGrid.innerHTML = '<p class="repos-loading">Loading...</p>';
  try {
    const res = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos`);
    if (!res.ok) throw new Error("Failed to fetch repos");
    const data = await res.json();
    allRepos = data.sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0));
    renderRepos();
    buildLanguageFilter();
  } catch (err) {
    reposGrid.innerHTML = '<p class="repos-error">Could not load repositories right now. Please try again later.</p>';
  }
}

function renderRepos(filter = "All") {
  if (!reposGrid) return;
  const list = filter === "All" ? allRepos : allRepos.filter(r => r.language === filter);
  if (!list.length) {
    reposGrid.innerHTML = '<p class="repos-empty">No repositories found.</p>';
    return;
  }
  reposGrid.innerHTML = list.map(repo => `
    <article class="repo-card">
      <h3 class="repo-name"><a href="${repo.html_url}" target="_blank" rel="noopener noreferrer">${repo.name}</a></h3>
      <p class="repo-desc">${repo.description || "No description yet."}</p>
      <div class="repo-meta">
        <span class="repo-lang">${repo.language || "—"}</span>
        <span class="repo-stars">★ ${repo.stargazers_count || 0}</span>
      </div>
    </article>
  `).join("");
  const newCards = reposGrid.querySelectorAll(".repo-card");
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-visible"); o.unobserve(e.target); } });
    }, { threshold: 0.1 });
    newCards.forEach(c => obs.observe(c));
  } else {
    newCards.forEach(c => c.classList.add("is-visible"));
  }
}

function buildLanguageFilter() {
  if (!languageFilter) return;
  const langs = [...new Set(allRepos.map(r => r.language).filter(Boolean))];
  languageFilter.innerHTML = '<option value="All">All</option>' + langs.map(l => `<option value="${l}">${l}</option>`).join("");
}

if (languageFilter) {
  languageFilter.addEventListener("change", e => renderRepos(e.target.value));
}

loadRepos();

console.log("Portfolio ready:", projects.length, "projects");
