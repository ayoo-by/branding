# SocialButton

A round icon link to a profile or an email address: glass on the home page's mesh, solid with a painted edge inside a page.

## Usage

- Under each name on the home page, and at the foot of About (`layouts/_partials/social.html`). The set comes from `site.Params.social`; Ayooby's (email, GitHub and Ayooby Labs) are in `home.html`.

## Markup

```html
<div class="socials" data-glass data-connected>
  <a class="social" data-piece href="mailto:..." aria-label="Email" title="Email">...</a>
</div>

<div class="socials">
  <a class="social press" href="mailto:..." aria-label="Email" title="Email">...</a>
</div>
```

## Tokens

- `size-button-m` circles, `space-pieces` apart, `on-primary-container` icons at 1.5rem.
- `size-button-s` below 22.4rem wide or 26rem tall.
- Fill `primary-container`: a tint at `glass-tint-alpha-clear` on glass, solid with `glass-rim` on a page. Pressed: `radius-pressed-56`.

## Do and Don't

- Do put the accessible name on the link, never the icon.
- Don't use the glass version in a page's own content.
