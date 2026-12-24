# Favicons

The favicon set ayoo.by and quickna.me share, served from each site's root. It has two looks: the bare eagle for a browser tab, and the eagle on beige for a home screen, dock or app list.

- `favicon.svg`: the tab mark, transparent and cropped tight to the eagle. Adapts to the browser's scheme through `prefers-color-scheme`: `#51613f` in light, `#a7bf8f` in dark.
- `favicon.ico` (16, 32 and 48px frames): the tab mark in mid-sage `#7c9067`, since it cannot follow the scheme. It lives in the branding repository's `favicons/` folder only; this store does not take `.ico` files.
- `favicon-96x96.png`: the same mid-sage tab mark at 96px. Neither site links it.
- `apple-touch-icon.png` (180px), `web-app-manifest-192x192.png` and `web-app-manifest-512x512.png`: the app icon, sage `#51613f` on opaque beige `#f3f0e7`. Keep it opaque: a system fills a transparent icon with a colour of its own, and black hides the sage. The eagle sits inside the maskable safe zone, so the manifest lists each file as `any maskable`.
- `site.webmanifest`: ayoo.by's manifest and the base for quickna.me's. `display` is `browser`, so no browser offers to install ayoo.by. quickna.me serves the same file with its own name and description, and `display: standalone`, so browsers can offer the install.

Link them in the head as both sites do:

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<meta name="apple-mobile-web-app-title" content="Diab">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#f3f0e7">
```

Set `apple-mobile-web-app-title` to the site's own short name, and switch the `theme-color` meta to `#0f1622` when the dark theme is active. The branding repository's README has the commands that rebuild the app icons.
