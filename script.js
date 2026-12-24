/* Andro Fady — Week 2: mobile menu, data-driven cards, and animations */

const projects = [
  {
    title: "VANTERA ERP",
    description: "An integrated ERP platform designed to streamline business management, resources, and daily operations.",
    tags: ["ERP"],
    image: "images/vantera-erp.png",
    alt: "Screenshot of the VANTERA ERP website homepage",
    link: "https://vantera-erp-eight.vercel.app/"
  },
  {
    title: "DAWAMI",
    description: "A workforce management platform designed to organize employees, attendance, and daily business operations.",
    tags: ["Workforce"],
    image: "images/dawami.png",
    alt: "Screenshot of the DAWAMI website homepage",
    link: "https://dawami-woad.vercel.app/"
  },
  {
    title: "NOIR AUTO HAUS",
    description: "An automotive showroom website designed to present vehicles and provide a digital showroom experience.",
    tags: ["Showroom"],
    image: "images/noir-auto-haus.png",
    alt: "Screenshot of the NOIR AUTO HAUS website homepage",
    link: "https://noir-auto-haus.fadysgb2016.workers.dev"
  }
];

const grid = document.querySelector("#projects-grid");
const filterBar = document.querySelector("#filter-bar");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#primary-nav");
const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

let activeFilter = "All";
let swapTimer;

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
      <figure class="project-preview">
        <img src="${project.image}" alt="${project.alt}" width="1400" height="829" loading="lazy">
      </figure>
      <div class="project-body">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description}</p>
        <a class="project-link" href="${project.link}" target="_blank" rel="noopener noreferrer"
           aria-label="View ${project.title} project (opens in a new tab)">View Project <span aria-hidden="true">&#8599;</span></a>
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
  }, 180);
}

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

filterBar.addEventListener("click", event => {
  const button = event.target.closest(".filter-btn");
  if (button) {
    renderProjects(button.dataset.filter);
  }
});

/* About Me: type the paragraph word by word, then hide the typing dots */
const aboutText = document.querySelector("#about-text");
const typingDots = document.querySelector(".typing-dots");

if (aboutText && typingDots) {
  const words = aboutText.textContent.trim().split(/\s+/);

  if (reducedMotionQuery.matches) {
    typingDots.classList.add("is-done");
  } else {
    /* Keep every word in the DOM so the paragraph never reflows while typing. */
    aboutText.textContent = "";
    const wordSpans = words.map((word, index) => {
      const span = document.createElement("span");
      span.className = "typed-word";
      span.textContent = word;
      aboutText.append(span);
      if (index < words.length - 1) {
        aboutText.append(document.createTextNode(" "));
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
    typingDots.classList.add("is-typing");

    function finishTyping() {
      clearInterval(timer);
      clearTimeout(safety);
      wordSpans.forEach(span => span.classList.add("is-shown"));
      typingDots.classList.add("is-done");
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
}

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

console.log("Portfolio ready:", projects.length, "projects");
renderProjects();
