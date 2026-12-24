## Not synced

- Components are static renditions of the ayoo.by theme's Hugo templates and CSS classes: there is no component library to bundle. The blog has no posts yet, so post titles, summaries and tags in the previews are examples; the markup is the templates'. Pressed states are shown by preview-only stand-in classes that restate the CSS.
- The glass and the mesh gradient are script (`js/glass.js`, `js/stripe-gradient.js`), which the previews do not run. The cards show what the CSS draws without it: a tinted pane with a light rim, and the mesh's still gradient. The refraction, the merging and the neighbours giving way are only on the sites.
- quickna.me's form lives in its Worker, not the theme stylesheet. The Field card shows its input; DESIGN.md describes the rest under Form.
- The CSS springs live in `tokens/motion.json`: the page has no motion family, so they appear in `tokens.css` and the brand book, not in the token tables.
- `favicon.ico` stays in the branding repository's `favicons/` folder: this store does not take `.ico` files.
- This system is generated from ayoo-by/branding and the ayoo.by theme. Change those sources, rebuild with `bun run design-system`, and republish; edits made on this page would be overwritten.
