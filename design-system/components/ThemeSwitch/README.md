# ThemeSwitch

The light, system and dark control: an M3 Expressive connected toggle group whose options are round at rest, square off while pressed, and settle on `corner-medium` when selected.

## Usage

- The navbar (on glass) and the first hero stage (the stage's one tinted control). The Labs pill on the second stage borrows the hero look, with its two options as one continuous round fill; it is not a theme control.
- Phone widths in the navbar use the `.theme-cycle` chip instead: one overlay chip that shows the current preference's icon and cycles light, system, dark.

## Markup

```html
<div class="theme-switch" role="group" aria-label="Colour theme">
  <button class="theme-switch__btn" type="button" data-theme-set="light" aria-label="Light theme" title="Light">...</button>
  <button class="theme-switch__btn is-active" type="button" data-theme-set="auto" aria-label="Match system theme" title="System" aria-pressed="true">...</button>
  <button class="theme-switch__btn" type="button" data-theme-set="dark" aria-label="Dark theme" title="Dark">...</button>
</div>
```

`main.js` sets `is-active` and `aria-pressed`, stores the choice in `localStorage` and follows the OS while on System. `theme-init.js` resolves the theme before first paint.

## Tokens

| Context | Track | Icons | Selected |
| --- | --- | --- | --- |
| Navbar | `glass-overlay` | `on-surface-variant` | `secondary-container`, `on-secondary-container` icon |
| Hero | `primary`, specular line, primary-tinted shadow | `on-primary` at 74% | `on-primary` at 20%, full `on-primary` icon |

Options are 2.25rem. Selected: `corner-medium`; pressed: `corner-small`; hover and press draw the state layer (`state-hover`, `state-pressed`), all on the fast springs.

## Behaviour

- A theme change swaps the tokens at once; the shape morph and fills ride the fast springs.
- Selection shows as a fill and a shape change, never colour alone.

## Do and Don't

- Do match the surface to the surroundings: overlay on the nav, tinted on the hero.
- Don't make the switch glass of its own: it always sits on glass.
