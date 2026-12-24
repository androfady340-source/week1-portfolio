/* Andro Fady — portfolio interactions */
const projects = [
  { title: "VANTERA ERP", description: "An integrated ERP platform designed to streamline business management, resources, and daily operations.", tags: ["ERP"], image: "images/vantera-erp.png", alt: "Screenshot of the VANTERA ERP website homepage", link: "https://vantera-erp-eight.vercel.app/", detail: "vantera-erp.html" },
  { title: "DAWAMI", description: "A workforce management platform designed to organize employees, attendance, and daily business operations.", tags: ["Workforce"], image: "images/dawami.png", alt: "Screenshot of the DAWAMI website homepage", link: "https://dawami-woad.vercel.app/", detail: "dawami.html" },
  { title: "NOIR AUTO HAUS", description: "An automotive showroom website designed to present vehicles and provide a digital showroom experience.", tags: ["Showroom"], image: "images/noir-auto-haus.png", alt: "Screenshot of the NOIR AUTO HAUS website homepage", link: "https://noir-auto-haus.fadysgb2016.workers.dev", detail: "noir-auto-haus.html" }
];

document.documentElement.classList.add("js");
const grid = document.querySelector("#projects-grid");
const filterBar = document.querySelector("#filter-bar");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const revealedImages = new Set();
let pageUsesViewTransition = false;

document.addEventListener("pagereveal", event => {
  pageUsesViewTransition = Boolean(event.viewTransition);
  const image = document.querySelector("[data-shared-image]");
  if (event.viewTransition && image && !isInViewport(image)) image.style.viewTransitionName = "none";
});

function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return rect.bottom > 0 && rect.top < window.innerHeight && rect.right > 0 && rect.left < window.innerWidth;
}
function sharedName(detail) {
  return "shot-" + detail.replace(/\.html$/i, "").replace(/[^a-z0-9-]/gi, "-").toLowerCase();
}

document.addEventListener("pageswap", event => {
  const images = [...document.querySelectorAll("[data-shared-image]")];
  images.forEach(image => { if (!isInViewport(image)) image.style.viewTransitionName = "none"; });
  if (event.viewTransition) {
    event.viewTransition.finished.finally(() => images.forEach(image => {
      if (image.style.viewTransitionName === "none") image.style.removeProperty("view-transition-name");
    }));
  }
});

if (grid && filterBar) {
  const categories = ["All", ...new Set(projects.flatMap(project => project.tags))];
  const buttons = categories.map(category => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "filter-btn";
    button.dataset.filter = category;
    button.textContent = category;
    button.setAttribute("aria-pressed", String(category === "All"));
    if (category === "All") button.classList.add("is-active");
    filterBar.append(button);
    return button;
  });
  const indicator = document.createElement("span");
  indicator.className = "filter-indicator";
  indicator.setAttribute("aria-hidden", "true");
  filterBar.prepend(indicator);

  function moveIndicator(animate = true) {
    const active = buttons.find(button => button.classList.contains("is-active"));
    if (!active) return;
    if (!animate) indicator.classList.add("no-transition");
    indicator.style.left = active.offsetLeft + "px";
    indicator.style.top = active.offsetTop + "px";
    indicator.style.width = active.offsetWidth + "px";
    indicator.style.height = active.offsetHeight + "px";
    if (!animate) requestAnimationFrame(() => requestAnimationFrame(() => indicator.classList.remove("no-transition")));
  }

  function observePreview(preview, image) {
    const key = image.getAttribute("src");
    if (revealedImages.has(key)) return;
    const begin = () => {
      if (reduceMotion.matches || pageUsesViewTransition || !("IntersectionObserver" in window)) return;
      const observer = new IntersectionObserver((entries, obs) => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        image.classList.add("is-wiping");
        image.addEventListener("animationend", () => image.classList.remove("is-wiping"), { once: true });
        revealedImages.add(key);
        obs.disconnect();
      }, { threshold: 0.15 });
      observer.observe(preview);
    };
    if (image.complete && image.naturalWidth > 0) begin();
    else {
      image.addEventListener("load", begin, { once: true });
      image.addEventListener("error", () => revealedImages.add(key), { once: true });
    }
  }

  function buildCards(list) {
    return list.map(project => {
      const destination = project.detail || project.link;
      const name = project.detail ? sharedName(project.detail) : "";
      const transition = name ? ' style="view-transition-name: ' + name + '" data-shared-image' : "";
      return '<article class="project-card"><a class="project-preview" href="' + destination + '" aria-label="View details for ' + project.title + '"><img src="' + project.image + '" alt="' + project.alt + '" width="1400" height="829" loading="lazy"' + transition + '></a><div class="project-body"><p class="project-tag">' + project.tags.join(" / ") + '</p><h3 class="project-title">' + project.title + '</h3><a class="project-link" href="' + destination + '">View Details <span aria-hidden="true">&#8599;</span></a></div></article>';
    }).join("");
  }

  function renderProjects(filter = "All") {
    buttons.forEach(button => {
      const active = button.dataset.filter === filter;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    moveIndicator(true);
    const matching = filter === "All" ? projects : projects.filter(project => project.tags.includes(filter));
    grid.innerHTML = buildCards(matching);
    grid.querySelectorAll(".project-preview").forEach(preview => observePreview(preview, preview.querySelector("img")));
  }
  filterBar.addEventListener("click", event => {
    const button = event.target.closest(".filter-btn");
    if (button && filterBar.contains(button)) renderProjects(button.dataset.filter);
  });
  window.addEventListener("resize", () => moveIndicator(false), { passive: true });
  renderProjects("All");
  requestAnimationFrame(() => moveIndicator(false));
}

if (menuToggle && nav) {
  function closeMenu(restoreFocus = false) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    if (restoreFocus) menuToggle.focus();
  }
  menuToggle.addEventListener("click", () => {
    const open = !nav.classList.contains("open");
    nav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      event.preventDefault();
      closeMenu(true);
    }
  });
}

const detailImage = document.querySelector(".detail-visual img");
if (detailImage) {
  const currentPage = location.pathname.split("/").pop();
  const project = projects.find(item => item.detail === currentPage);
  if (project) {
    detailImage.style.viewTransitionName = sharedName(project.detail);
    detailImage.dataset.sharedImage = "";
  }
}

/* Existing word-by-word intro effect. */
function startWordTyping(block, dots) {
  if (!block || !dots) return;
  const words = block.textContent.trim().split(/\s+/);
  if (reduceMotion.matches) { dots.classList.add("is-done"); return; }
  block.textContent = "";
  const spans = words.map((word, index) => {
    const span = document.createElement("span");
    span.className = "typed-word";
    span.textContent = word;
    block.append(span);
    if (index < words.length - 1) block.append(document.createTextNode(" "));
    return span;
  });
  const times = [];
  let time = Date.now() + 1100;
  spans.forEach((_, index) => {
    times.push(time);
    const remaining = spans.length - 1 - index;
    time += remaining < 14 ? 60 + Math.round((remaining / 14) * 60) : 120;
  });
  let shown = 0;
  dots.classList.add("is-typing");
  function finish() {
    clearInterval(timer);
    clearTimeout(safety);
    spans.forEach(span => span.classList.add("is-shown"));
    dots.classList.add("is-done");
  }
  const timer = setInterval(() => {
    const now = Date.now();
    while (shown < spans.length && now >= times[shown]) spans[shown++].classList.add("is-shown");
    if (shown >= spans.length) finish();
  }, 50);
  const safety = setTimeout(finish, times[times.length - 1] - Date.now() + 1200);
}
document.querySelectorAll("[data-type-text]").forEach(block => startWordTyping(block, block.parentElement.querySelector(".typing-dots")));

/* Existing section reveal behavior, with a visible fallback. */
const revealItems = document.querySelectorAll("[data-reveal]");
if (revealItems.length && !reduceMotion.matches) {
  document.documentElement.classList.add("has-reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); obs.unobserve(entry.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach(item => {
      const siblings = [...item.parentElement.querySelectorAll("[data-reveal]")];
      const index = siblings.indexOf(item);
      if (index > 0) item.style.setProperty("--reveal-delay", index * 70 + "ms");
      observer.observe(item);
    });
  } else revealItems.forEach(item => item.classList.add("is-visible"));
}
console.log("Portfolio ready:", projects.length, "projects");
