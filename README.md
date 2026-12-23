# Andro Fady — Personal Portfolio

A single-page personal portfolio built for SkillMe Week 1: *"Your First Portfolio Page with HTML & CSS"*.

Built with **HTML5 and CSS3 only** — no JavaScript, frameworks, templates, or external dependencies (including web fonts).

**Live demo:** https://week1-portfolio-rho.vercel.app

## Structure

```
.
├── index.html          # Semantic page structure and real content
├── style.css           # Design system, layout, and responsive rules
├── images/
│   ├── portrait.jpg        # Original personal photograph (unmodified)
│   ├── vantera-erp.png     # Homepage screenshot
│   ├── dawami.png          # Homepage screenshot
│   └── noir-auto-haus.png  # Homepage screenshot
└── README.md
```

## What's included

- Sticky header with wordmark, primary navigation, and "Let's Talk" link
- Hero introducing Andro Fady with circular orange portrait backdrop
- About Me section with introduction and focus tags
- Selected Work section with exactly three project cards
- Contact section with email, GitHub, LinkedIn, and a "Send Message" link
- Footer with back-to-top link

## Running locally

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Design notes

- **Direction:** Framed editorial / Swiss print — near-black outer frame and solid black footer, name-led bold hero with an orange circular backdrop behind the portrait, and numbered sections (`01 About Me`, `02 Selected Work`, `03 Contact`). No gradients or decorative noise.
- **Palette:** Cream paper `#FAF0E5`, near-black ink and frame `#0E0E0E`, muted text `#574E46`, hairline rules `#E5D8CA`, and a single burnt-orange accent `#B73717` used on the circular backdrop, buttons, indices, and links.
- **Typography:** System stacks only — Georgia for display headings, system sans for body copy, monospace for labels, tags, and buttons.
- **Projects:** Flex row of three cards with uniform homepage screenshots, gap, subtle zoom on hover (disabled under `prefers-reduced-motion`), and orange "View Project" links.
- **Accessibility:** Semantic landmarks, skip link, descriptive image `alt`, visible focus states, readable color contrast, and `prefers-reduced-motion` support.
- **Responsive:** CSS Grid and Flexbox with breakpoints at 900px and 540px.

## Contact

Andro Fady — [androfady340@gmail.com](mailto:androfady340@gmail.com) · [GitHub](https://github.com/androfady340-source) · [LinkedIn](https://www.linkedin.com/in/andro-fady/)
