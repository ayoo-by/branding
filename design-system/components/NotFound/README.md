# NotFound

The 404 page: a centred section with an "Error 404" eyebrow, an `on-surface` title, one plain lead line and a button home.

## Usage

- `layouts/404.html`, with the toolbar like every inner page.

## Markup

```html
<section class="wrap section" style="text-align: center;">
  <p class="eyebrow">Error 404</p>
  <h1 class="enter" style="font-size: clamp(2.4rem, 7vw, 4rem); margin-top: 0.8rem;">Page not found</h1>
  <p class="lead enter" style="--d:.08s; margin: 1.25rem auto 0;">This page doesn't exist, or it moved.</p>
  <p class="enter" style="--d:.16s; margin-top: 1.75rem;"><a class="btn press" href="/">... Back home</a></p>
</section>
```

## Tokens

- Eyebrow `eyebrow` in `primary`; title `not-found-title` in `on-surface`; lead in `on-surface-variant`; a `.btn` home.

## Do and Don't

- Do keep the copy plain: no jokes, no exclamation marks.
