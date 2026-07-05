# Sameer Saifi — Personal Portfolio Website

A responsive, single-page portfolio website built from scratch with plain HTML, CSS, and JavaScript — no frameworks. Designed around a "code editor" theme to reflect a developer's actual workspace.

## Live sections

- **Hero** — an animated, syntax-highlighted "code editor" introduction
- **About** — short bio and quick facts
- **Skills** — frontend, backend, mobile, tools, and AI-assisted dev skills
- **Projects** — this site, plus placeholders for the To-Do app and Notes app
- **Contact** — a validated form (opens the visitor's email client) plus direct email/phone/LinkedIn links

## Features

- Dark/light theme toggle (defaults to the visitor's OS preference)
- Fully responsive layout with a mobile nav menu
- Smooth-scroll in-page navigation
- Client-side form validation (name, email format, minimum message length) with inline error messages
- No build step — just static HTML/CSS/JS

## Tech stack

- HTML5
- CSS3 (custom properties / design tokens, CSS Grid & Flexbox)
- Vanilla JavaScript (ES6+)

## Running it locally

No installation needed — just open `index.html` in a browser, or serve it locally:

```bash
python3 -m http.server 8080
# then visit http://localhost:8080
```

## Project structure

```
├── index.html      # markup and content
├── style.css       # design tokens, layout, and theming
├── script.js       # theme toggle, mobile nav, form validation
└── README.md
```

## Next steps / TODO

- [ ] Replace the "View Code" links under Projects with real GitHub repo links once those projects are pushed
- [ ] Connect the contact form to a real backend or a service like Formspree instead of `mailto:`
- [ ] Deploy via GitHub Pages, Netlify, or Vercel

## Author

**Sameer Saifi**
Email: sameersaifi9717@gmail.com
LinkedIn: [linkedin.com/in/sameersaifi001](https://linkedin.com/in/sameersaifi001)
