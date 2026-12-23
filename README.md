# Andro Fady — Personal Portfolio

A single-page personal portfolio built for SkillMe Week 1: *"Your First Portfolio Page with HTML & CSS"*.

Built with **HTML5 and CSS3 only** — no JavaScript, frameworks, templates, or external dependencies (including web fonts).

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

- Sticky header with wordmark and primary navigation
- About section with portrait and introduction
- Projects section with exactly three project cards
- Contact section with email, GitHub, and LinkedIn
- Footer with back-to-top link

## Running locally

Open `index.html` directly in a browser, or serve the folder locally:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Design notes

- **Direction:** Editorial / Swiss print — hierarchy comes from typography, rules, and whitespace rather than gradients or decoration.
- **Palette:** Warm paper `#F5F2EB`, card surface `#FAF8F4`, near-black ink `#1C1B19`, muted text `#5A5751`, hairline rules `#D8D3C7`, and a single burnt-orange accent `#B84A1E` used on card edges, indices, and links.
- **Typography:** System stacks only — Georgia for display headings, system sans for body copy, monospace for section indices and labels.
- **Projects:** Flex row of three cards with uniform homepage screenshots, gap, padding, a subtle radius, a light shadow, and a small hover lift (disabled under `prefers-reduced-motion`).
- **Accessibility:** Semantic landmarks, skip link, descriptive image `alt`, visible focus states, readable color contrast, and `prefers-reduced-motion` support.
- **Responsive:** CSS Grid and Flexbox with breakpoints at 900px and 540px.

## Contact

Andro Fady — [androfady340@gmail.com](mailto:androfady340@gmail.com) · [GitHub](https://github.com/androfady340-source) · [LinkedIn](https://www.linkedin.com/in/andro-fady/)
