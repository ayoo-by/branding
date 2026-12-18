# Shapes

Material 3 Expressive shapes: the faint backdrop at the top of inner pages, drifting slowly behind the floating navbar. The home page and quickna.me have the mesh gradient instead (see Hero).

## Usage

- Inner pages: a faint pair at the top (`.shapes--page`), behind the navbar and the page head, masked out towards the content, so the floating navbar always has something to refract.
- The full set of eight lives in `branding/shapes/` and in the Shapes asset group, for decoration elsewhere.

## Markup

```html
<div class="shapes shapes--page" aria-hidden="true">
  <span class="shape shape--d"><svg viewBox="0 0 100 100" focusable="false"><path fill="currentColor" d="..."/></svg></span>
  <!-- clover-4 b -->
</div>
```

The theme's `shapes.html` partial renders it from `branding/shapes/` (`{{ partial "shapes.html" "page" }}`). The order is fixed, because the pair is placed by `nth-child`.

## Tokens

- Tones: cookie-9 in `surface-container-high`, clover-4 in `secondary-container` at 55%.
- Motion: `ease-ambient`, 50s and 44s `infinite alternate`, translating a few percent and turning up to 60 degrees.

## Behaviour

- Sizes are clamped to the viewport; the pair sits off the top corners.
- Reduced motion: the shapes hold still in their resting arrangement.

## Do and Don't

- Do keep shapes faint and to the container tones.
- Don't give a shape a meaning, use one as an icon, or put one behind body text at full strength.
- Don't add shapes behind the home stages: the mesh is that page's backdrop.
