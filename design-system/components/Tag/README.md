# Tag

An M3 chip for a post's topic, in `secondary-container`, on the squarer `corner-small` so it reads against Sage's round buttons.

## Usage

- Card topics (spans, up to three), a post header's tags (links to the term pages) and the tag index.
- The active navbar item shares the fill, so taxonomy and navigation read as one family.

## Markup

```html
<div class="tags"><span class="tag">nginx</span></div>
<div class="tags"><a class="tag" href="/tags/nginx/">nginx</a></div>
```

## Tokens

- `secondary-container` fill, `on-secondary-container` text in `tag`, `corner-small`, padding `0.28rem 0.7rem`.
- Linked tags: a state layer at `state-hover` on hover, `state-pressed` and `corner-extra-small` while pressed.

## Do and Don't

- Do keep tags flat: a tonal fill, no shadow.
- Don't round them to `corner-full`: the square-round contrast is the point.
