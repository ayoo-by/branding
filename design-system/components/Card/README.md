# Card

A neumorphic post card, one link per card: date and reading time, a Fraunces title, a summary, up to three tags and a "Read post" foot.

## Usage

- The blog list (`layouts/blog/section.html`, nine per page), a tag's page (`layouts/term.html`) and any section without its own layout (`layouts/section.html`, which drops the meta and tags and says "Open").
- One destination per card; nothing clickable inside it.

## Markup

```html
<div class="grid grid--3">
  <a class="card" href="/blog/post/" data-reveal style="--d:0s">
    <div class="card__meta"><span class="mi"><svg class="ico" ...></svg> 12 Nov 2026</span><span class="mi"><svg class="ico" ...></svg> 6 min</span></div>
    <h3>Running HTTP/3 on a hardened NGINX</h3>
    <p>Summary in one or two lines.</p>
    <div class="tags"><span class="tag">nginx</span><span class="tag">security</span></div>
    <span class="card__foot">Read post <svg class="ico" ...></svg></span>
  </a>
</div>
```

## Tokens

- `surface`, `neu-raised-lg`, `corner-extra-large-increased`, padding `1.6rem`, no border. The grid gap is `1.75rem`.
- Meta `on-surface-variant` (`meta`); title `card-title` in `on-surface`; summary `card-summary` in `on-surface-variant`; foot `link-strong` in `primary`.

## Behaviour

- Hover: `neu-raised-xl`, a 2px rise, the title to `primary`, the foot arrow `translate(3px, -3px)`.
- Pressed: `neu-inset`, `corner-extra-large`, `scale(0.99)`.
- Shape rides `spring-default-spatial`; shadow and title colour ride `spring-default-effects`.
- Scroll reveals stagger by `--d: (index mod 3) × 0.06s` on the separate `translate` property, so hover and press still work.

## Do and Don't

- Do let the grid place cards (`auto-fill`, `minmax(min(100%, 18rem), 1fr)`).
- Don't put links inside a card: tags there are spans.
