# kaustav kumar — portfolio

Personal portfolio site. Vanilla HTML/CSS/JS, no frameworks.

**Live:** _deploy and add link here_

---

## Stack

| Layer | Library / Tech |
|---|---|
| Scroll | [Lenis](https://github.com/studio-freight/lenis) v1.0.29 — smooth scroll |
| Animation | [GSAP](https://gsap.com/) v3.12.5 + ScrollTrigger |
| Fonts | Archivo Black · Space Grotesk · IBM Plex Mono (Google Fonts) |
| Build | None — plain static files |

---

## Structure

```
portfolio/
├── index.html     # markup + section structure
├── style.css      # all styles, CSS variables, responsive breakpoints
└── script.js      # Lenis, GSAP animations, dynamic project cards, cursor
```

No build step, no bundler, no dependencies to install.

---

## Sections

- **Hero** — name, tagline, metadata grid, distortion effect on title hover
- **Education** — timeline with scroll-triggered slide-in
- **Experience** — Vodafone Idea · PwC Launchpad, hover fill animation
- **Projects** — horizontal scroll carousel (GSAP pinned scrub), dynamically rendered from `projectsData` array in `script.js`
- **Capabilities** — 6 skill categories, 3-col grid, accent hover
- **Connect** — resume, LinkedIn, GitHub, email
- **Footer** — auto-updating year

---

## Running locally

```bash
# Any static file server works
npx serve .

# or
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

> **Note:** Opening `index.html` directly via `file://` will break Google Fonts. Use a local server.

---

## Adding / editing projects

Projects are driven by the `projectsData` array in `script.js`. Add an object to add a card:

```js
{
    tag: 'CATEGORY LABEL',       // small caps label above title
    title: 'Project Name',
    desc: 'One paragraph description.',
    tech: ['React', 'Flask'],    // rendered as bordered tags
    link: 'https://...'          // "VIEW PROJECT →" target
}
```

Cards are injected into `#projectsContainer` at runtime. GSAP recalculates the horizontal scroll width automatically.

---

## Theming

CSS custom properties in `:root` and `[data-theme="dark"]`:

```css
--bg        /* page background     */
--text      /* primary text        */
--surface   /* alternate sections  */
--accent    /* green highlight     */
```

Toggle is wired to the `L / D` button (top-left). Swap `--accent` values in both blocks to change the highlight color globally.

---

## Responsive breakpoints

| Breakpoint | Layout changes |
|---|---|
| `≤ 1024px` | Hero single-col metadata, skills 2-col, connect 2-col |
| `≤ 768px` | Mobile padding, single-col skills, cursor disabled, `100svh` hero |
| `≤ 390px` | Single-col metadata and connect |

---
