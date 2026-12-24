/* Andro Fady — Week 2: mobile menu and data-driven project cards */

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

let activeFilter = "All";

function renderFilters() {
  const categories = ["All", ...new Set(projects.flatMap(project => project.tags))];

  filterBar.innerHTML = categories.map(category => `
    <button class="filter-btn${category === activeFilter ? " is-active" : ""}" type="button"
            data-filter="${category}" aria-pressed="${category === activeFilter}">${category}</button>
  `).join("");
}

function renderProjects(filter = "All") {
  activeFilter = filter;
  const matching = filter === "All"
    ? projects
    : projects.filter(project => project.tags.includes(filter));

  grid.innerHTML = matching.map(project => `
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

  renderFilters();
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
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion) {
    typingDots.classList.add("is-done");
  } else {
    let index = 0;
    aboutText.textContent = "";
    aboutText.setAttribute("aria-busy", "true");
    typingDots.classList.add("is-typing");

    setTimeout(function typeNextWord() {
      index += 1;
      aboutText.textContent = words.slice(0, index).join(" ");

      if (index < words.length) {
        setTimeout(typeNextWord, 120);
      } else {
        aboutText.removeAttribute("aria-busy");
        typingDots.classList.add("is-done");
      }
    }, 1100);
  }
}

console.log("Portfolio ready:", projects.length, "projects");
renderProjects();
