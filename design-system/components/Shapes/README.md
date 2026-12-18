# Shapes

The expressive backdrop: Material 3 Expressive shapes in the sage containers, drifting slowly behind the glass, replacing v1's aurora and WebGL mesh.

## Usage

- Home: the hero field behind both stages (`.shapes--hero`), filling the band's content box at the stage radius on `surface-container`. One shape straddles the seam, tying the stages together.
- Inner pages: a faint pair at the top (`.shapes--page`), behind the navbar and the page head, masked out towards the content, so the floating navbar always has something to refract.
- quickna.me: the hero field behind its single stage.

## Markup

```html
<div class="shapes shapes--hero" aria-hidden="true">
  <span class="shape shape--a"><svg viewBox="0 0 100 100" focusable="false"><path fill="currentColor" d="..."/></svg></span>
  <!-- clover-4 b, pill c, sunny a, soft-burst b, gem d -->
</div>
```

The theme's `shapes.html` partial renders it from `branding/shapes/` (`{{ partial "shapes.html" "hero" }}` or `"page"`); the Worker inlines the same paths. The order is fixed, because the field places shapes by `nth-child`.

## Tokens

- Tones: `.shape--a` `primary-container`, `.shape--b` `secondary-container`, `.shape--c` `tertiary-container`, `.shape--d` `surface-container-highest`. Inner pages draw in `surface-container-high`, the second shape in `secondary-container` at 55%.
- Motion: `ease-ambient`, each shape 36s to 52s `infinite alternate`, translating a few percent, rotating up to 60 degrees and scaling between 0.94 and 1.08.

## Behaviour

- Sizes and positions are percentages of the field, with a second arrangement for tall, narrow screens (`max-aspect-ratio: 4/5`).
- Reduced motion: the shapes hold still in their resting arrangement.

## Do and Don't

- Do keep shapes to the four container tones.
- Don't give a shape a meaning, use one as an icon, or put one behind body text at full strength.
- Don't add more shapes: six on the hero, two on a page.
