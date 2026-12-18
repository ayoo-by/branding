## Not synced

- Components are static renditions of the ayoo.by theme's Hugo templates and CSS classes: there is no component library to bundle. The blog has no posts yet, so post titles, summaries and tags in the previews are examples; the markup is the templates'. Hover and press states are shown by preview-only stand-in classes that restate the theme's values.
- quickna.me's form (the neumorphic tray, inset fields and the filled button) lives in its Worker, not the theme stylesheet, so it has no card here; DESIGN.md describes it under Form.
- The mesh gradient and the glass lens are script (`js/backdrop.js`, `js/stripe-gradient.js`), which the previews do not run: the Hero card shows the mesh's still fallback, with the lens outlines computed once at the card's size.
- The M3 Expressive springs live in `tokens/motion.json`: the page has no motion family, so they appear in `tokens.css` and the brand book, not in the token tables.
- `favicon.ico` stays in the branding repository's `favicons/` folder: this store does not take `.ico` files.
- This system is generated from ayoo-by/branding and the ayoo.by theme. Change those sources, rebuild with `bun run design-system`, and republish; edits made on this page would be overwritten.
