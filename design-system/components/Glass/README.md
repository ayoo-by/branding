# Glass

Liquid Glass, Sage's material for chrome that floats over content: a translucent fill, a backdrop blur with saturation and contrast, a 1px rim and a specular top line.

## Usage

- The navbar (regular), the toast (deep) and the hero stages (clear). Nothing else is glass.
- Only over something: the mesh gradient on the home page and quickna.me, the faint shapes and scrolling content on inner pages. Over flat `surface` alone it reads as a pale box.
- The clear hero stages take the lens from `branding/js/backdrop.js`: their glass moves to a clipped `.lens` layer with a drawn rim, and in Chromium bends the mesh along the edges (see Hero).
- Anything placed on glass (nav links, the nav theme switch, hero social chips) takes `glass-overlay`, or `glass-overlay-strong` when hovered or pressed. Never glass on glass.
- Tint one control per glass surface at most: the hero theme switch, in `primary`.

## Markup

```html
<div class="glass">...</div>
<div class="glass glass--deep">...</div>
<div class="glass glass--clear">...</div>
```

`.glass` adds no padding, layout or text colour; the consumer provides them. It sets `border-radius: corner-large-increased`; components restate the recipe at their own radius (the navbar and toast at `corner-full`, the stages at `corner-extra-extra-large`).

## Tokens

| Variant | Fill | Backdrop | Shadow |
| --- | --- | --- | --- |
| Regular | `glass-fill` | `blur(glass-blur) saturate(glass-saturate) contrast(glass-range)` | `glass-shadow` |
| Deep | `glass-fill-deep` | `blur(glass-blur-deep) saturate(glass-saturate) contrast(glass-range)` | `glass-shadow-deep` |
| Clear | `glass-fill-clear` | `blur(glass-blur-clear) saturate(glass-saturate-clear)` | none on the stages |

Every variant adds `inset 0 0 0 1px glass-rim` and `inset 0 1px 0 0 glass-highlight` to its `box-shadow`, so the rim and the specular line follow the radius. Dark glass is the navy canvas, not grey.

## Behaviour

- Glass does not move on hover. The things on it change instead.
- Reduce Transparency: glass becomes opaque `surface-container-low` with no backdrop filter.
- Increase Contrast: the rim becomes `outline`.
- Where `backdrop-filter` is unsupported, the fill, rim and shadow still render, unblurred.

## Do and Don't

- Do keep the `-webkit-backdrop-filter` line beside every `backdrop-filter`.
- Do keep text on glass to `on-surface`, `on-surface-variant` and `primary`.
- Don't put glass on the canvas with nothing behind it, or on other glass.
- Don't put neumorphic surfaces on glass, except inside an opaque `surface` tray.
