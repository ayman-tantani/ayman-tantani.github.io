# Ayman Tantani — Portfolio

Official personal portfolio for **Ayman Tantani**: Computer Engineering, AI, Data Science, Software Architecture, and MLOps.  
Live: [https://ayman-tantani.github.io/](https://ayman-tantani.github.io/)

## Highlights

- **SEO-first**: canonical URL, meta description, OpenGraph/Twitter cards, JSON-LD `Person` schema, semantic HTML5, sitemap, robots.
- **Premium frontend**: dark modern UI, responsive layout, reveal animations, accessible navigation, EN/FR language toggle.
- **Optimized assets**: WebP images, lazy loading, preload hero, OG image, favicon/manifest.
- **Static & fast**: no build step, Bootstrap 5 CDN, vanilla JS, GitHub Pages ready.

## Structure

```text
.
├── index.html          # Main single-page portfolio
├── style.css           # Custom design system and responsive styles
├── script.js           # i18n, scroll/reveal interactions, UX behavior
├── sitemap.xml         # Search engine sitemap
├── robots.txt          # Crawl rules + sitemap reference
├── site.webmanifest    # PWA/metadata manifest
├── favicon.ico
├── README.md
└── assets/
    └── media/          # All images, logos, and certification files (single folder)
```

## Deployment (GitHub Pages)

1. Push this repository to GitHub as `ayman-tantani.github.io` (or any Pages repo).
2. In **Settings → Pages**, set source to the default branch and `/ (root)`.
3. Verify canonical URL in `index.html`, `sitemap.xml`, and `robots.txt`.

## Customization

- Update text/translations in `script.js` (`translations.en` / `translations.fr`).
- Replace/add files in `assets/media/` and update references in `index.html`.
- Adjust sections/content in `index.html` as your profile evolves.

## License

Content © Ayman Tantani. Code may be reused as a template with attribution.
