# Pager

Newer and older post links at the foot of a post, as two neumorphic blocks at opposite ends.

## Usage

- `layouts/blog/page.html`, under the prose. Posts sort newest first, so `NextInSection` is the newer post (left) and `PrevInSection` the older one (right).
- The blog list's pagination shares the `.pager` row with raised buttons and the page counter; see Button.

## Markup

```html
<nav class="pager" aria-label="Post navigation">
  <div class="prev"><a href="..."><span class="neu"><small>← Newer</small><strong>Title</strong></span></a></div>
  <div class="next"><a href="..."><span class="neu"><small>Older →</small><strong>Title</strong></span></a></div>
</nav>
```

## Tokens

- Block: `.neu` (`surface`, `neu-raised`, `corner-large-increased`), padding `1rem 1.25rem`.
- Label `on-surface-variant` with text arrows; title `on-surface` at 500.

## Behaviour

- The links are block-level, so the focus ring wraps the whole block.
- Hover extrudes to `neu-raised-xl`; press sinks to `neu-inset` at `corner-large`, on the default springs.

## Do and Don't

- Do keep the text arrows; the pager uses no icons.
- Don't lift the block: neumorphism extrudes.
