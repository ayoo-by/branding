# Backlink

A `primary` text link led by a left arrow, back to the post list: "All posts" on a post.

## Usage

- One per page, at the top of a post header.

## Markup

```html
<a class="backlink" href="/blog/"><svg class="ico" ...><!-- arrow-left --></svg> All posts</a>
```

## Tokens

- `primary` in `link-strong`, icon `1em`.

## Behaviour

- The arrow nudges 3px left on hover, on `ease-squish`. Never underlined.

## Do and Don't

- Don't use it for anything but going back.
