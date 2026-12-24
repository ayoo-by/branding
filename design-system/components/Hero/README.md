# Hero

The home page: an animated mesh gradient fills the screen, two names sit straight on it, and only the controls are glass.

## Usage

- ayoo.by's home page (`layouts/home.html`): Diab Neiroukh, then Ayooby, each over its social buttons. One screen, no scroll.
- quickna.me uses the same mesh and one name, with its form underneath.

## Markup

```html
<canvas class="hero__mesh" data-sage-mesh aria-hidden="true"></canvas>
<div class="hero">
  <section class="hero__who">
    <h1 class="hero__name enter"><a href="/about/"><span class="hero__fn">Diab</span> <span class="hero__ln">Neiroukh</span></a></h1>
    <div class="socials" data-glass data-connected>...</div>
  </section>
</div>
```

## Tokens

- Mesh: `mesh-1` to `mesh-4`, passed to the library as `--gradient-color-1` to `4`. The canvas's CSS paints a still gradient of the same colours, which is what this card shows.
- Names: `hero-name`, the first part `primary` at 600, the second `on-surface` italic 400.

## Behaviour

- The mesh flows on its own and is rebuilt when the theme changes. Reduced motion never starts it.
- The names and buttons rise in turn on `ease-press`.
- A screen under 34rem tall and at least 40rem wide puts the names side by side.

## Do and Don't

- Do keep small text on the mesh to `on-surface`; only the big names may use `primary`.
- Don't put a panel behind the names, or a call-to-action button beside them.
