# Amarachukwu Alphonsus: Portfolio

A one-page portfolio in burgundy and off-white. It uses plain HTML, CSS and JS, with GSAP animations; no build step.

## Preview locally
```
python -m http.server 5507
```
Then open http://127.0.0.1:5507

## Adding work (no code needed)
Every blank mockup has a slot name. Save an image into `assets/work/` with that name (`.jpg`, `.png` or `.webp`), and it appears in the mockup automatically.

| Slot file name | Where it shows |
|---|---|
| `profile` | Hero phone + About phone (her photo) |
| `cert-seo`, `cert-copywriting`, `cert-degree` | Certificate cards |
| `design-01` … `design-06` | "My work" scrolling band |
| `social-01` | Blank phone in Social Media Marketing (next to News at 2) |
| `strategy-01`, `strategy-02`, `strategy-design` | Content Strategy |
| `copy-01`, `copy-design` | Copywriting |
| `seo-01`, `seo-web` | SEO & Web Content |
| `email-01`, `email-design` | Email & Newsletters |
| `press-01`, `press-design` | Brand Comms |
| `connect-01` | Phone in the Connect section |

Example: `assets/work/profile.jpg` fills both photo phones.

Phones are tall (9:19), "design" cards are 4:5 or 3:4, and the website mockup is 16:10. Images are cropped to fit.

## Editing
- Text: `index.html`.
- Skill tiles: the `TOOLS` list at the top of `js/main.js`.
- Colours: the variables at the top of `css/style.css` (`--burgundy`, `--offwhite` …).
- News at 2 stats: the `—` values in the Social Media section of `index.html`.
- Email link: replace `hello@example.com` in the Connect section.

## Publishing on GitHub Pages
Push this folder to a public repo, then go to Settings → Pages → Deploy from branch → `main` / root.
