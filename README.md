# David Gölzner — Portfolio Website

A responsive single-page portfolio built with vanilla HTML, CSS and JavaScript. No build step or dependencies are required. It can be hosted directly on GitHub Pages.

## Run locally
Open `index.html` in a browser. For the best experience, use a small local server (for example VS Code Live Server).

## Deploy to GitHub Pages
1. Create a GitHub repository and add the contents of this folder to its root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select your branch (usually `main`) and `/ (root)`, then save.
5. Your site will be published at the GitHub Pages URL shown in that section.

## Personalize the content
- **Projects, skills, career milestones and slideshow:** edit `js/data.js`.
- **Profile and project imagery:** replace the placeholder SVGs in `assets/images/` with your own images. Keep the filenames or update the paths in `index.html` and `js/data.js`.
- **Contact:** replace `hello@example.com` in `index.html` with your preferred email address.
- **Name, tagline and bio:** edit the text directly in `index.html`.
- **Colors and typography:** edit `css/variables.css`.

## Structure
```text
portfolio-website/
├── index.html
├── README.md
├── css/
│   ├── main.css
│   ├── variables.css
│   ├── base.css
│   ├── header.css
│   ├── pages.css
│   └── responsive.css
├── js/
│   ├── data.js
│   └── main.js
└── assets/
    └── images/
```

## Notes
- Navigation uses in-page view switching and updates the URL hash.
- Project cards, skill groups, career milestones and the About slideshow are data-driven.
- The contact CTA opens a native HTML dialog.
- The design respects `prefers-reduced-motion`.
