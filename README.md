# Portfolio · Luis Sautto

Personal portfolio built from scratch with HTML, CSS and JavaScript (no frameworks) and deployed with GitHub Pages.

**Live site:** https://luissr07.github.io

![Home section of the portfolio](img/projects/portfolio.png)

## Features
- Responsive layout, light and dark theme (follows the system setting, remembers your choice)
- English and German, switchable from the navigation
- Chat assistant that answers questions about my CV (backend: [cv-assistant](https://github.com/LuisSR07/cv-assistant))
- Accessibility: skip link, keyboard focus styles, contrast checked for both themes, reduced-motion support
- Self-hosted fonts (no requests to third parties) and a privacy / legal notice page
- Optimised images (WebP with PNG/JPG fallback), Open Graph preview and structured data

## Structure
- `index.html`: page content
- `css/`: styles (`style.css`), chat widget (`chat.css`), self-hosted fonts (`fonts.css`)
- `js/`: theme and menu (`main.js`), translations (`i18n.js`), chat widget (`chat.js`)
- `img/`: profile photo, project screenshots and social preview image
- `docs/`: CV (PDF)
- `privacy.html`: privacy policy and legal notice

## Run locally
No build step. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Credits
Fonts: [Inter](https://rsms.me/inter/) and [Fraunces](https://github.com/undercasetype/Fraunces), both under the SIL Open Font License (see `fonts/`).
