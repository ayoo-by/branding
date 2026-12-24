# Pager

Newer and older post links at the foot of a post: one rounded block split down the middle.

## Usage

- `layouts/blog/page.html`, under the prose. Posts sort newest first, so `NextInSection` is the newer post (left) and `PrevInSection` the older one (right). With only one of them, it takes the whole block.
- The blog list's own pages use two buttons around "Page 2 of 3" (`.pages`); see Button.

## Markup

```html
<nav class="rows pager" aria-label="Post navigation">
  <a class="row press" href="..."><small>← Newer</small><strong>Title</strong></a>
  <a class="row press" href="..."><small>Older →</small><strong>Title</strong></a>
</nav>
```

## Tokens

- A `.row` on each side: `surface-container`, `space-seam` between them, `radius-list-outer` outside, `radius-list-inner` at the seam.
- Label `meta` in `on-surface-variant` with text arrows; title `on-surface` at 500.

## Do and Don't

- Do keep the text arrows; the pager uses no icons.
