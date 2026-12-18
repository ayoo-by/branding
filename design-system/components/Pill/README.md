# Pill

The blog list's page counter: a shallow neumorphic well, read rather than pressed.

## Usage

- Between "Newer" and "Older" on the blog list, once there is more than one page.

## Markup

```html
<span class="pill">Page 2 / 3</span>
```

## Tokens

- `surface`, `neu-inset-sm`, `corner-full`, padding `0.5rem 1.05rem`, `on-surface-variant` text in `pill`.

## Do and Don't

- Don't make it pressable: wells are for reading and typing, raised surfaces for pressing.
