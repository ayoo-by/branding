# Navbar

The inner pages' navigation: a floating Liquid Glass capsule with the brand, the Blog and About links and the theme switch, sticky at the top with a soft scroll edge once content passes under it.

## Usage

- Every page but home (`layouts/_partials/header.html`, included by `baseof.html`).

## Markup

```html
<nav class="nav" aria-label="Primary">
  <div class="wrap">
    <div class="nav__inner">
      <a class="nav__brand" href="/"><b>Diab</b> <span class="nav__brand-ln">N<span class="nav__brand-rest">eiroukh</span></span></a>
      <div class="nav__menu"><a href="/blog/" class="is-active" aria-current="page">Blog</a><a href="/about/">About</a></div>
      <div class="nav__right">
        <div class="theme-switch" role="group" aria-label="Colour theme">...</div>
        <button class="theme-cycle" type="button" data-theme-cycle aria-label="Change colour theme">...</button>
      </div>
    </div>
  </div>
</nav>
```

## Tokens

- Capsule: regular glass (`glass-fill`, `glass-blur`, `glass-saturate`, `glass-range`), `corner-full`, `glass-shadow` with the inset `glass-rim` and `glass-highlight` line.
- Brand: `brand`, the first word `primary`.
- Links: `nav-link` in `on-surface-variant`, at least 2.5rem tall. Hover `glass-overlay` and `on-surface`; press `glass-overlay-strong` and `corner-medium`. Active: `secondary-container`, `on-secondary-container`, `nav-link-emphasized`.

## Behaviour

- Past `scrollY > 12` the nav gets `.is-stuck`: the shadow deepens to `glass-shadow-deep`, and a scroll-edge band fades in behind it (a 6px blur from 88% `surface` to nothing, masked to the bottom), on `spring-default-effects`.
- 760px and below: the surname collapses to "N.", and the three-way switch gives way to the one cycle chip.
- Reduce Transparency: the capsule is opaque `surface-container-low` and the scroll edge a solid `surface` band.

## Do and Don't

- Do keep everything on the capsule as overlay fills or tonal fills.
- Don't add a divider under the bar: the scroll edge replaces it.
