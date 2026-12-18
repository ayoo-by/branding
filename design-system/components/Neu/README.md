# Neu

Sage's neumorphic surface for content on the canvas: the same fill as the page, lit from the upper left, so it reads as pressed out of the page.

## Usage

- Raised for things you press: cards, buttons, pager blocks, social chips on the canvas, the hero corner circle, prose images and code blocks.
- Inset for things you type into or read from: text fields, the page counter, and a raised surface while it is held.
- Only on the canvas (`surface`), or inside an opaque `surface` tray resting on glass (the quickna.me form). Never directly on glass.

## Markup

```html
<div class="neu">...</div>
<div class="neu neu--inset">...</div>
```

`.neu` sets `background: surface`, `border-radius: corner-large-increased` and `box-shadow: neu-raised`, no border; `.neu--inset` swaps in `neu-inset`. Components restate the recipe at their own size and radius.

## Tokens

| Shadow | Geometry | Use |
| --- | --- | --- |
| `neu-raised` | 5px offset, 12px blur | Buttons, pager blocks, chips, the corner circle |
| `neu-raised-lg` | 9px, 22px | Cards, the form tray |
| `neu-raised-xl` | 13px, 30px | A raised surface under the pointer |
| `neu-inset` | inset 4px, 9px | Fields, a pressed card or pager block |
| `neu-inset-sm` | inset 2px, 5px | A pressed button, the page counter |

Each pairs `neu-highlight` to the upper left with `neu-shade` to the lower right. Both come from the canvas's own hue (beige tone 100 and 80 in light, navy tone 16 and 1 in dark), so the shadows stay tinted to the canvas.

## Behaviour

- Hover extrudes (`neu-raised-xl`) instead of lifting; press sinks inset and morphs the corners tighter, on the default or fast spring.
- Increase Contrast: every neumorphic surface gains a 1px `outline` edge.

## Do and Don't

- Do leave room for the shadow: grids of neumorphic cards use a `1.75rem` gap.
- Do give a control that relies on its edge something that passes 3:1: a label, or an `outline` indicator like the fields.
- Don't add a border or a grey drop shadow.
- Don't put a neumorphic surface on a colour that is not its own.
