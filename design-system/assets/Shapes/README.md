# Shapes

Eight Material 3 Expressive shapes, generated from the AndroidX MaterialShapes definitions (rounded polygons with their corner rounding and smoothing) and normalised to a 100 by 100 box: clover-4, cookie-4, cookie-9, flower, gem, pill, soft-burst and sunny. Apache-2.0 (`shapes/LICENSE` in the branding repository).

- Each is one path in `currentColor`. On the sites the theme's shapes partial (ayoo.by) and the Worker (quickna.me) inline the path and colour it by role: `primary-container`, `secondary-container`, `tertiary-container` or `surface-container-highest` in the hero field, `surface-container-high` and `secondary-container` at the top of inner pages.
- Each file is single ink in `currentColor`, so shown through an image tag (as these tiles are) it has no colour to inherit and renders black. Inline the path and set `color` instead.
- Decoration only. Never give a shape a meaning, never use one as an icon, and never put one behind body text at full strength.
