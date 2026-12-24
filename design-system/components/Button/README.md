# Button

The solid button for anything inside a page. The same pill and the same press as glass, without the lens.

## Usage

- `.btn`: "Newer" and "Older" around the page count, "Back home" on the 404 page, the tag index.
- `.btn--primary`: the one main action on a page. quickna.me's "Shorten".

## Markup

```html
<a class="btn press" href="/">... Back home</a>
<button class="btn btn--primary press" type="button">Shorten</button>
```

## Tokens

| | Fill | Label | Height | Pressed |
| --- | --- | --- | --- | --- |
| `.btn` | `primary-container` | `on-primary-container`, `button` | `size-button-s` | `radius-pressed-40` |
| `.btn--primary` | `primary` | `on-primary`, `button-emphasized` | `size-button-m` | `radius-pressed-56` |

## Behaviour

- Corners ride `ease-squish`, growth `ease-press`. Hover lays `state-hover` of the label colour over the fill.

## Do and Don't

- Do keep to one `.btn--primary` per page.
- Don't add a shadow, an outline or a glow.
