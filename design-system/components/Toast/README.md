# Toast

A deep Liquid Glass capsule at bottom centre that says "Coming soon" for 2.6 seconds when a `[data-coming-soon]` link is pressed.

## Usage

- The home page, for destinations that are not ready (the Ayooby name and its corner).

## Markup

```html
<div class="toast" data-toast role="status" aria-live="polite">Coming soon</div>
```

## Tokens

- `glass-fill-deep`, `blur(glass-blur-deep) saturate(glass-saturate) contrast(glass-range)`, `glass-shadow-deep` with the inset `glass-rim` and `glass-highlight` line, `corner-full`, `on-surface` text in `button`.

## Behaviour

- It rises 1rem and scales from 0.96 on `spring-default-spatial` as it fades in on `spring-default-effects`, then leaves after 2600ms.
- It takes no clicks or focus.

## Do and Don't

- Don't put links or errors in it.
