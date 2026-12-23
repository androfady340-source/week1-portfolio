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

- **Direction:** Framed editorial / Swiss print — thick near-black outer frame and solid black footer, bold typographic hero with an orange call-to-action, and an offset orange frame behind the portrait. No gradients or decorative noise.
- **Palette:** Cream paper `#FAF0E5`, card surface `#FFF7EE`, near-black ink and frame `#0E0E0E`, muted text `#574E46`, hairline rules `#DCCDBD`, and a single burnt-orange accent `#B73717` used on the CTA, nav links, portrait offset, card edges, and contact panel.
- **Typography:** System stacks only — Georgia for display headings, system sans for body copy, monospace for section indices and labels.
- **Projects:** Flex row of three cards with uniform homepage screenshots, gap, padding, a subtle radius, a light shadow, and a small hover lift (disabled under `prefers-reduced-motion`).
- **Accessibility:** Semantic landmarks, skip link, descriptive image `alt`, visible focus states, readable color contrast, and `prefers-reduced-motion` support.
- **Responsive:** CSS Grid and Flexbox with breakpoints at 900px and 540px.

## Contact

Andro Fady — [androfady340@gmail.com](mailto:androfady340@gmail.com) · [GitHub](https://github.com/androfady340-source) · [LinkedIn](https://www.linkedin.com/in/andro-fady/)
