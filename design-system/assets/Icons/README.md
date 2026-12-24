# Icons

The theme's whole icon set, copied from its icon partial (`themes/sage/layouts/_partials/icon.html`): Lucide icons (ISC licence) on a 24px grid at `stroke-width` 1.8, round caps and joins, no fill. Each is single ink in `currentColor`: inline the SVG and set CSS `color` (`on-primary-container` on glass and buttons, `on-primary` on the active one). Shown through an image tag they render black.

- `github`, `linkedin`, `twitter`, `telegram`, `instagram`, `mail`, `globe`, `rss`: social buttons. The site config names which ones appear; today that is mail, github, instagram, linkedin and telegram. `telegram` is a custom paper plane, not Lucide's `send`.
- `sun`, `moon`, `monitor`: the three theme-switch options (light, dark, system).
- `plus`: the toolbar's menu button; it turns 45 degrees into a cross while the menu is open.
- `arrow-left`, `arrow-right`: the backlink ("All posts", "Back home") and the blog list's "Newer" and "Older" buttons.
- `arrow-up-right`, `chevron-right`: not used by the sites today.
- `calendar`, `clock`: the date and reading time in rows and article meta.
- `sparkles`: "Products and services" in the toolbar's menu, the post author in article meta, and a page's optional eyebrow.
- `tag`: the eyebrow on the tag index and tag pages.
- `flask`: Ayoo by Labs, in the toolbar's menu.

Render them the way the partial does: `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">`, and put the accessible name on the link or button around the icon.
