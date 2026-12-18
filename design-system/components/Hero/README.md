# Hero

The split home hero: two clear Liquid Glass stages, Diab Neiroukh above and Ayooby below, floating over a mesh gradient that fills the page, each with a centred name and a corner cut out of its glass.

## Usage

- The home page only (`layouts/home.html`), which has no navbar and never scrolls (`body.is-home`, `100dvh`).
- Two stages, always. No third stage, no off-centre name, no call-to-action button.
- quickna.me uses the same mesh and lens behind its single stage, without a corner.

## Markup

```html
<section class="hero hero--split">
  <canvas class="hero__mesh" data-sage-mesh aria-hidden="true"></canvas>
  <div class="hero__stage" data-sage-lens>
    <div class="hero__topbar"><div class="theme-switch" role="group" aria-label="Colour theme">...</div></div>
    <div class="hero__head">
      <h1><a class="hero__name" href="/about/"><span class="hero__fn">Diab</span> <span class="hero__ln">Neiroukh</span></a></h1>
      <div class="hero__socials"><div class="socials">...</div></div>
    </div>
    <a class="hero-corner" data-sage-cutout href="/blog/">...</a>
  </div>
  <div class="hero__stage" data-sage-lens>...</div>
  <div class="toast" data-toast role="status" aria-live="polite">Coming soon</div>
</section>
```

`branding/js/backdrop.js` does the rest: `mesh(Gradient)` animates the canvas, and `lens()` gives each stage a `.lens` layer (its glass, clipped to the stage's outline with the corner cut out, and a rim) and the class `.has-lens`.

## Tokens

- Mesh: `mesh-1` to `mesh-4`, passed to the library as `--gradient-color-1` to `4`; the canvas's CSS paints a still diagonal gradient of the same four as the fallback.
- Stage glass (on `.lens`, or on the stage itself without script): `glass-fill-clear`, `blur(glass-blur-clear) saturate(glass-saturate-clear)`, `corner-extra-extra-large` (1.75rem at 620px and below), a `glass-highlight` top line and soft lower glow, a static specular gradient from the upper left, and a 1px `glass-rim` drawn along the whole outline, cut-out included. In Chromium the lens bends the mesh along a band about 40px wide at every edge.
- Names: `hero-split-name`, the first part `primary` at 600, the second `on-surface` italic 400.
- Corner: a neumorphic circle (`neu-raised`, `primary` arrow) that morphs to a `corner-large` square in `tertiary-container` and tilts 8 degrees on hover; `corner-title` and its subtitle both in `on-surface`, because they sit on the moving mesh, whose darkest sage drops `on-surface-variant` to 3:1.
- The top bar holds the theme switch on the first stage and the Labs pill on the second, both tinted `primary` (see ThemeSwitch).

## Behaviour

- The mesh flows continuously and is rebuilt in the new colours when the theme changes. Reduced motion never starts it.
- Hover a stage with a pointer, or tap its background on touch, and it grows to about 60/40 on `spring-default-spatial` (`flex-grow` 1.5). The cut-out and rim follow at once; the lens map is redrawn once the stage settles. A second tap collapses it; taps on links and buttons are left alone.
- Entrances: the switch fades in at 0.1s, the names rise at 0.08s and 0.12s, the socials at 0.3s, the corners at 0.5s, on the slow spatial spring.
- "Ayooby" and its corner show the "Coming soon" toast for now.
- This card shows the mesh's still fallback, with the lens outlines computed at the card's size, so its stages do not grow on hover.

## Do and Don't

- Do keep the names centred and the corner as the one counterweight.
- Do keep small text on the stages and in the cut-out to `on-surface`.
- Don't add glass inside a stage: the chips and switches on it are overlay fills or the one tinted control.
- Don't put the mesh behind anything but the hero stages.
