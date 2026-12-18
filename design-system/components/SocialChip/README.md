# SocialChip

A round icon link for a social profile or email: neumorphic on the canvas, an overlay fill on a hero stage.

## Usage

- The hero socials (on glass) and the About page's social row (on the canvas). The set comes from `site.Params.social` (`layouts/_partials/social.html`); the Ayooby stage lists email and GitHub directly.

## Markup

```html
<div class="socials">
  <a class="social" href="mailto:public@ayoo.by" aria-label="Email"><svg class="ico" ...><!-- mail --></svg></a>
  <a class="social" href="https://github.com/lzlrd" aria-label="GitHub" target="_blank" rel="me noopener">...</a>
</div>
```

## Tokens

- 2.75rem circles, `on-surface` icons at 1.2rem, `0.75rem` gaps.
- On the canvas: `surface`, `neu-raised`; hover `neu-raised-lg`; pressed `neu-inset-sm`.
- On a hero stage (`.hero__stage .social`): `glass-overlay`, no shadow; hover `glass-overlay-strong` and a 2px lift.
- Both: hover turns the icon `primary`; pressed morphs to `corner-medium`.

## Behaviour

- Shape and lift ride `spring-fast-spatial`; fills and colour ride `spring-fast-effects`.

## Do and Don't

- Do put the accessible name on the link, never the icon.
- Don't make a chip glass: on glass it is an overlay fill.
