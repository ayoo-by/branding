# Glass

Sage's one material: small tinted lenses for controls that float over the page. Ported from Material Glass.

## Usage

- The theme switch, the toolbar with its menu and toast, and the home page's social buttons. Nothing else.
- Only in a layer fixed to the screen. A control inside a page that scrolls is solid, with the same shape and press.
- Never glass on glass, and never a glass panel with text to read.

## Markup

```html
<div data-glass data-connected>
  <button data-piece>...</button>
  <button data-piece>...</button>
</div>
<div class="toast" data-piece data-from="toolbar-bar">Coming soon</div>
```

`data-glass` is one surface and `data-piece` a shape in it. `data-connected` makes the pieces give way to a press. `data-from="id"` hides a piece until it has `data-out`, then beads it out of that one. Then `glass()` from `js/glass.js`.

## Tokens

| Property | Token |
| --- | --- |
| `--tint` | `primary-container` at rest, `primary` when active |
| `--alpha` | `glass-tint-alpha` with an icon, `glass-tint-alpha-text` with words |
| `--pressed` | `radius-pressed-40` or `radius-pressed-56`, by height |
| `--bevel`, `--extrusion` | `glass-bevel-40` or `-56`, `glass-extrusion-40` or `-56`, by height |

## Behaviour

- Press: corners square off, the piece grows by `press-scale`, its neighbours give way. It never darkens.
- Pieces merge only while one is travelling.
- Without script or WebGL, and under Reduce Transparency, Increase Contrast or forced colours, the CSS draws a tinted pane instead. Under the last three it is opaque.

## Do and Don't

- Do put things that should never run together in separate `data-glass` surfaces.
- Don't lower a tint below its alpha token, and don't add a shadow, glow or border.
