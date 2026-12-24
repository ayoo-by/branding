# Toolbar

The site's navigation: one glass bar with Home, Blog, About and Products, fixed bottom centre on every page of ayoo.by.

## Usage

- Every page (`layouts/_partials/header.html`, included by `baseof.html`). quickna.me has none.
- The links come from `menu.main` in the site config. Products has no page yet, so it is a button that shows the toast.

## Markup

```html
<nav class="toolbar" aria-label="Primary" data-glass>
  <div class="toolbar__bar" id="toolbar-bar" data-piece>
    <a class="toolbar__item press" href="/">Home</a>
    <a class="toolbar__item press" href="/blog/" aria-current="page">Blog</a>
    <a class="toolbar__item press" href="/about/">About</a>
    <button class="toolbar__item press" type="button" data-coming-soon>Products</button>
  </div>
  <div class="toast" data-piece data-from="toolbar-bar" role="status">Coming soon</div>
</nav>
```

## Tokens

- Bar: `size-toolbar-bar`, `space-toolbar-padding`, `glass-tint-alpha-text`, `space-screen` from the bottom edge.
- Items: `size-toolbar-item`, `button`; the current one is solid `primary` in `button-emphasized`.

## Behaviour

- A pressed item squares off without growing, because the bar around it has no room to give.

## Do and Don't

- Do stop at four short words: the bar has to fit a 320px screen.
- Don't make an item glass: it is a fill on the bar.
- Don't put a button beside the bar. A plus means "create", and the site has nothing to create.
