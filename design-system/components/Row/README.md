# Row

One entry in a list. Rows stack into a single rounded block with thin gaps of canvas between them.

## Usage

- The blog list (`layouts/blog/section.html`), a tag's page (`layouts/term.html`) and other sections (`layouts/section.html`), all through `layouts/_partials/row.html`.
- One link per row; nothing clickable inside it.

## Markup

```html
<div class="rows">
  <a class="row press" href="/blog/post/">
    <h3>Running HTTP/3 on a hardened NGINX</h3>
    <div class="meta"><span class="mi">... 12 Nov 2026</span><span class="mi">... 6 min</span></div>
    <p>Summary in one or two lines.</p>
    <div class="tags"><span class="tag">nginx</span></div>
  </a>
</div>
```

## Tokens

- `surface-container`, `space-cells` between rows, `radius-list-outer` on the outside corners, `radius-list-inner` between.
- Title `row-title` in `on-surface`; date, reading time and summary in `on-surface-variant`.

## Behaviour

- A row is too wide to grow, so a press moves only its corners, to `radius-pressed-56`.

## Do and Don't

- Do let a list be one column, however wide the screen.
- Don't add a shadow, a border or a "read more" link.
