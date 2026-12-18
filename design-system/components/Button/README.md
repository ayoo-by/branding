# Button

The raised button: a neumorphic pill that draws an M3 state layer on hover and, while held, sinks inset and squares its corners.

## Usage

- The blog list's "Newer" and "Older", either side of the page counter, each at its own width.
- quickna.me's "Shorten" is the filled variant: `primary` fill, `on-primary` label in `button-emphasized`, the same extrusion, press and morph. It lives in the Worker, not the theme.

## Markup

```html
<nav class="pager" style="justify-content:center;gap:0.6rem" aria-label="Pagination">
  <a class="btn" href="/blog/"><svg class="ico" ...><!-- arrow-left --></svg> Newer</a>
  <span class="pill">Page 2 / 3</span>
  <a class="btn" href="/blog/page/3/">Older <svg class="ico" ...><!-- arrow-right --></svg></a>
</nav>
```

## Tokens

- `surface` fill, `on-surface` label in `button`, `neu-raised`, `corner-full`, at least 2.75rem tall, padding `0.7rem 1.3rem`, icon `1.05em`.
- Hover: a state layer of the label colour at `state-hover`.
- Pressed: `neu-inset-sm`, `scale(0.98)`, `corner-medium`, the state layer at `state-pressed`.

## Behaviour

- Radius and scale ride `spring-fast-spatial`; shadow and colour ride `spring-fast-effects`.
- Reduced motion drops the press scale.

## Do and Don't

- Do keep one button style per surface: raised on the canvas, filled for the single primary action in a tray.
- Don't add an outer glow, a border or a custom cursor.
