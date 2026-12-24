# ThemeSwitch

The light, system and dark control: three connected glass buttons, fixed top right on every page of both sites.

## Markup

```html
<div class="theme-switch" data-glass data-connected role="group" aria-label="Colour theme">
  <button type="button" data-piece data-theme-set="light" aria-label="Light theme" title="Light">...</button>
  <button type="button" data-piece data-theme-set="auto" aria-label="Match system theme" title="System" aria-pressed="true">...</button>
  <button type="button" data-piece data-theme-set="dark" aria-label="Dark theme" title="Dark">...</button>
</div>
```

The page's script sets `aria-pressed`, stores the choice in `localStorage` and follows the OS while on System. The theme is resolved before first paint.

## Tokens

- `size-button-s` tall, 3rem wide, `space-seam` apart, `space-screen` from the corner. `radius-inner` at the seams.
- Resting tint `primary-container`; selected `primary` with an `on-primary` icon.

## Behaviour

- Selection changes colour and shape together, on `spring-checked`. A press moves the neighbours.

## Do and Don't

- Do set `aria-pressed` before `glass()` runs, so it starts in the right state.
- Don't hide it or fold it into a menu on small screens: it fits.
