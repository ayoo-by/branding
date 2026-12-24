# Field

A glass pill to type in. quickna.me stacks three of them over its mesh.

## Usage

- Only over the mesh. It is tinted `surface`, not sage: the sage tint is for things to press.
- The placeholder names the field, and an `aria-label` repeats it, because a placeholder goes once you type.

## Markup

```html
<div data-glass>
  <input class="field" data-piece type="text" placeholder="URL" aria-label="URL">
  <button class="btn btn--primary" data-piece type="button">Shorten</button>
</div>
```

The surface sets `--bevel` and `--extrusion` to the 56px tokens.

## Tokens

- `size-button-m` tall, `radius-full`, `space-pieces` apart.
- Tint `surface` at `glass-tint-alpha-clear`, a 1px `outline` hairline, `on-surface` text. The placeholder is the same colour at 80%.

## Behaviour

- It shows the focus ring and never presses.

## Do and Don't

- Do keep the hairline: the lens alone is under 3:1 where the mesh is pale.
- Don't use `on-surface-variant` for the placeholder: it falls under 4.5:1 on clear glass.
