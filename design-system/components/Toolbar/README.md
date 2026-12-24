# Toolbar

The site's navigation: four connected glass buttons, Home, Blog, About and Products, fixed bottom centre on every page of ayoo.by.

## Usage

- Every page (`layouts/_partials/header.html`, included by `baseof.html`). quickna.me has none.
- The links come from `menu.main` in the site config. Products has no page yet, so it is a button that shows the toast.

## Markup

```html
<nav class="toolbar" aria-label="Primary" data-glass data-connected>
  <a class="toolbar__item" data-piece href="/">Home</a>
  <a class="toolbar__item" data-piece href="/blog/" aria-current="page">Blog</a>
  <a class="toolbar__item" data-piece href="/about/">About</a>
  <button class="toolbar__item" id="products" type="button" data-piece data-coming-soon>Products</button>
  <div class="toast" data-piece data-from="products" role="status">Coming soon</div>
</nav>
```

## Tokens

- `size-button-m` tall, `space-seam` apart, `space-screen` from the bottom edge, `button` labels.
- Tint `primary-container` at `glass-tint-alpha-clear` on the home page's mesh, `glass-tint-alpha-text` over a page.
- The current one: tint `primary` at `glass-tint-alpha-text`, `button-emphasized`.

## Behaviour

- A pressed item squares off and grows, and its neighbours give way, so the row keeps its width.

## Do and Don't

- Do stop at four short words: they have to fit a 320px screen.
- Don't put a bar behind the items: glass never sits on glass.
- Don't put another button beside them.
