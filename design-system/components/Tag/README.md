# Tag

A small pill that names a topic.

## Usage

- Up to three in a row, as plain spans, because the row is already a link. All of them in a post's header, as links to the tag's page.

## Markup

```html
<div class="tags"><span class="tag">nginx</span></div>
<div class="tags"><a class="tag press" href="/tags/nginx/">nginx</a></div>
```

## Tokens

- `secondary-container` with `on-secondary-container` text, the `tag` style, `radius-full`, `space-seam` apart. Pressed: `corner-small`.

## Do and Don't

- Don't put a tag link inside a row.
