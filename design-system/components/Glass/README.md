# Glass

Sage's one material: small, clear, tinted lenses for controls that float. Ported from Material Glass.

## Usage

- Over the mesh: the home page's social buttons, and quickna.me's fields, button and result.
- Fixed to the screen, over a page: the theme switch, and the toolbar with its toast.
- A control in a page's own content is solid, with a painted edge and the same shape and press.
- Never glass on glass, and never a glass panel with more than a sentence or two.

## Markup

```html
<div data-glass data-connected>
  <button data-piece>...</button>
  <button data-piece>...</button>
</div>
<div class="toast" data-piece data-from="products">Coming soon</div>
```

`data-glass` is one surface and `data-piece` a shape in it. `data-connected` makes the pieces give way to a press. `data-from="id"` hides a piece until it has `data-out`, then beads it out of that one. Then `glass()` from `js/glass.js`.

## Tokens

| Property | Token |
| --- | --- |
| `--tint` | `primary-container` at rest, `primary` when active, `surface` to type in |
| `--alpha` | `glass-tint-alpha-clear` over the mesh; over a page `glass-tint-alpha` with an icon, `glass-tint-alpha-text` with words; `glass-tint-alpha-text` when selected |
| `--pressed` | `radius-pressed-40` or `radius-pressed-56`, by height |
| `--bevel`, `--extrusion` | `glass-bevel-40` or `-56`, `glass-extrusion-40` or `-56`, by height |

## Behaviour

- Press: corners square off, the piece grows by `press-scale`, its neighbours give way. It never darkens.
- The edge curves in to the middle like a droplet, and the tint deepens along it (`glass-absorption`).
- Pieces merge only while one is travelling.
- Without script or WebGL, and under Reduce Transparency, Increase Contrast or forced colours, the CSS draws a tinted pane instead. Under the last three it is opaque.

## Do and Don't

- Do put things that should never run together in separate `data-glass` surfaces.
- Don't lower a tint below its alpha token, and don't add a shadow or glow. Only a field has a border.
