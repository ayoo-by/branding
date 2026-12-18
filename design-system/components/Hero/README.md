# Hero

The split home hero: two clear Liquid Glass stages, Diab Neiroukh above and Ayooby below, over one shared shape field, each with a centred name and a faux-cutout corner.

## Usage

- The home page only (`layouts/home.html`), which has no navbar and never scrolls (`body.is-home`, `100dvh`).
- Two stages, always. No third stage, no off-centre name, no call-to-action button.

## Markup

```html
<section class="hero hero--split">
  <div class="shapes shapes--hero" aria-hidden="true">...</div>
  <div class="hero__stage">
    <div class="hero__topbar"><div class="theme-switch" role="group" aria-label="Colour theme">...</div></div>
    <div class="hero__head">
      <h1><a class="hero__name" href="/about/"><span class="hero__fn">Diab</span> <span class="hero__ln">Neiroukh</span></a></h1>
      <div class="hero__socials"><div class="socials">...</div></div>
    </div>
    <a class="hero-corner" href="/blog/">...</a>
  </div>
  <div class="hero__seam" aria-hidden="true"><span class="hero__seam-fill hero__seam-fill--top-bl"></span>...</div>
  <div class="hero__stage">...</div>
  <div class="toast" data-toast role="status" aria-live="polite">Coming soon</div>
</section>
```

## Tokens

- Stage: `glass-fill-clear`, `blur(glass-blur-clear) saturate(glass-saturate-clear)`, `corner-extra-extra-large` (1.75rem at 620px and below), inset `glass-rim`, a `glass-highlight` top line and a soft lower glow, plus a static specular gradient from the upper left.
- Band, seam, seam fills, corner block and its masks: `surface`, so they read as cut out of the glass.
- Names: `hero-split-name`, the first part `primary` at 600, the second `on-surface` italic 400.
- Corner: a neumorphic circle (`neu-raised`, `primary` arrow) that morphs to a `corner-large` square in `tertiary-container` and tilts 8 degrees on hover; `corner-title` in `on-surface`, a subtitle in `on-surface-variant` that turns `primary`.
- The top bar holds the theme switch on the first stage and the Labs pill on the second, both tinted `primary` (see ThemeSwitch).

## Behaviour

- Hover a stage with a pointer, or tap its background on touch, and it grows to about 60/40 on `spring-default-spatial` (`flex-grow` 1.5). A second tap collapses it; taps on links and buttons are left alone.
- Entrances: the switch fades in at 0.1s, the names rise at 0.08s and 0.12s, the socials at 0.3s, the corners at 0.5s, on the slow spatial spring.
- "Ayooby" and its corner show the "Coming soon" toast for now.

## Do and Don't

- Do keep the names centred and the corner as the one counterweight.
- Do keep everything that cuts into the glass in `surface`.
- Don't add glass inside a stage: the chips and switches on it are overlay fills or the one tinted control.
