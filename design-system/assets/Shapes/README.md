# Shapes

Eight Material 3 Expressive shapes, generated from the AndroidX MaterialShapes definitions (rounded polygons with their corner rounding and smoothing) and normalised to a 100 by 100 box: clover-4, cookie-4, cookie-9, flower, gem, pill, soft-burst and sunny. Apache-2.0 (`shapes/LICENSE` in the branding repository).

- Each is one path in `currentColor`. On ayoo.by the theme's shapes partial inlines the path and colours it by role: `surface-container-high` and `secondary-container` at the top of inner pages. The home page and quickna.me have the mesh gradient instead.
- Each file is single ink in `currentColor`, so shown through an image tag (as these tiles are) it has no colour to inherit and renders black. Inline the path and set `color` instead.
- Decoration only. Never give a shape a meaning, never use one as an icon, and never put one behind body text at full strength.
