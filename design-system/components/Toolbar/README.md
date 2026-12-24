# Toolbar

The site's navigation: a glass bar with Home, Blog and About, and a plus button beside it, fixed bottom centre on every page of ayoo.by.

## Usage

- Every page (`layouts/_partials/header.html`, included by `baseof.html`). quickna.me has none.
- The bar's links come from `menu.main` in the site config. The plus holds "Ayoo by Labs" and "Products and services".

## Markup

```html
<nav class="toolbar" aria-label="Primary">
  <div data-glass>
    <div class="toolbar__bar" id="toolbar-bar" data-piece>
      <a class="toolbar__item press" href="/">Home</a>
      <a class="toolbar__item press" href="/blog/" aria-current="page">Blog</a>
    </div>
    <div class="toast" data-piece data-from="toolbar-bar" role="status">Coming soon</div>
  </div>
  <div data-glass>
    <button class="toolbar__more" id="toolbar-more" type="button" data-piece popovertarget="menu" aria-label="More">...</button>
    <div class="menu" id="menu" popover>
      <a class="menu__item" data-piece data-from="toolbar-more" href="...">... Ayoo by Labs</a>
    </div>
  </div>
</nav>
```

## Tokens

- Bar: `size-toolbar-bar`, `space-toolbar-padding`, `glass-tint-alpha-text`. Items: `size-toolbar-item`, `button`; the current one is solid `primary` in `button-emphasized`.
- Plus: `size-fab`, `radius-fab`, tint `primary`. Menu items: `size-button-m`, `space-seam` apart.
- `space-screen` from the bottom edge, `space-pieces` between the bar and the plus.

## Behaviour

- The menu is a popover: it opens without script, and Escape or a click elsewhere closes it and returns focus to the plus.
- Its items bead out of the plus on `spring-expand` and sink back on `spring-collapse`.
- The bar and the plus are separate surfaces, so what comes out of one never runs into the other.

## Do and Don't

- Do keep the bar to three or four short words. Everything else goes in the plus.
- Don't make an item glass: it is a fill on the bar.
