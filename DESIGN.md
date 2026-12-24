# Design System: Sage

Sage is the design language of Ayooby, ayoo.by and quickna.me: warm beige by day, deep navy by night, with one sage-green accent carried across both. Version 3 has two layers. **The page** is flat and solid: beige or navy canvas, editorial serif names, tonal rows. **The controls float over it as Material Glass**: small, clear, tinted lenses that bend what passes behind them, square off under a press, and pour out of one another when something opens. Behind the home page and quickna.me an animated mesh gradient fills the screen and gives the glass something to bend. It is hand-built and framework-free, and ayoo.by reads and navigates without JavaScript.

These are the usage rules for designers and agents. Every token lives in `tokens/tokens.json` (and the CSS springs in `tokens/motion.json`), so the rules name tokens (`primary`, `glass-tint-alpha`, `radius-pressed-56`) instead of repeating what they hold. Where this document and the code disagree, the code wins and this document gets fixed.

The material, its shapes, its press and its springs come from [Material Glass](https://github.com/Rahkeen/MaterialGlass) by Rikin Marfatia (MIT). The colours, type, voice and layouts are Sage's own.

---

## 1. Visual Theme & Atmosphere

Sage feels like **drops of tinted glass resting on paper**. The page underneath is matte and quiet; the few things you can press sit above it, thick enough to have an edge that catches light. Nothing shouts. Hierarchy comes from a confident editorial serif, one desaturated green and generous space, never from neon or size alone.

- **Density: 3-4 (airy).** One idea per zone. Lists and prose tighten up but never crowd.
- **Variance: 3-4 (composed).** The home page is two centred names, one above the other, with their links. Inner pages are one centred column. This symmetry is intentional; do not force off-axis splits onto it.
- **Motion: 6 (springy, short, physical).** Every press answers the same way. Pieces of glass merge only while they travel. The mesh flows slowly and on its own. There is always a full reduced-motion fallback.

The dark theme is the same room with the lights down: the canvas turns navy, the accent lifts to tone 80 so it still reads, and the glass tint deepens. It is not a different design.

---

## 2. Colour Palette & Roles

One palette, two complete themes, written as **Material 3 colour roles**. Light is the base. The default preference is **System** (`auto`): with no stored choice the page follows the OS. The theme is resolved before first paint, so nothing flashes.

**Sage is the only accent hue.** Every accent role is generated from one HCT hue, 132.5, at different chroma. The neutrals are Sage's own: beige in light, navy in dark. The one exception is One Dark syntax highlighting inside code blocks. Set every colour from a token, never a copy of its value.

### Surfaces
- `surface`: the canvas, the `theme-color` meta, and the tint of quickna.me's glass fields.
- `surface-container`: content on the canvas: list rows and pager blocks.
- `surface-container-high`: inline code.
- The other container steps, `surface-dim`, `surface-bright` and the `inverse-*` roles complete the M3 set. The sites do not use them.

### Text and edges
- `on-surface`: primary text, headings that are not accent, all small text on the mesh, and the focus ring. Off-black in light, **never pure `#000`**.
- `on-surface-variant`: secondary text **on a solid surface**: leads, summaries, dates. Never on the mesh, or on glass over it.
- `outline`: boundaries that must hold 3:1: the edge of a field, and every control under Increase Contrast.
- `outline-variant`: decorative hairlines only.

### Accent roles
- `primary`: **the brand accent**. Page and article titles, the eyebrow, the first half of a name, links. As a fill it marks **the active piece**: the selected theme, the current toolbar item, a filled button. Carries `on-primary`.
- `primary-container`: the tint of **every resting piece of glass you can press**, and the fill of the solid buttons on a page. Text selection. Carries `on-primary-container`.
- `secondary-container`: tags. Carries `on-secondary-container`.
- `tertiary`: prose list markers and the blockquote rule.

### Mesh and code
- `mesh-1` to `mesh-4`: the four colours of the mesh gradient, read by the library as `--gradient-color-1` to `4`. By day two sages and two beiges; by night three navies and one sage inflection. They only ever fill that canvas, never text or controls.
- `code-bg`, `code-ink`: code blocks in both themes (One Dark; Hugo style `onedark`).

### Contrast
WCAG 2 ratios, measured. Glass is translucent, so it is measured over the worst thing that could pass behind it: pure black and pure white over a page, the worst mesh colour over the mesh.

| Pair | Light | Dark | Needs |
| --- | --- | --- | --- |
| `on-surface` on `surface` | 11.2:1 | 15.1:1 | 4.5:1 |
| `on-surface` on `surface-container` | 10.2:1 | 13.6:1 | 4.5:1 |
| `on-surface-variant` on `surface-container` | 5.5:1 | 9.0:1 | 4.5:1 |
| `on-secondary-container` on `secondary-container` | 6.9:1 | 7.2:1 | 4.5:1 |
| Icon on glass, `glass-tint-alpha` | 4.0:1 | 3.6:1 | 3:1 |
| Label on glass, or on a selected piece, `glass-tint-alpha-text` | 4.8:1 | 4.7:1 | 4.5:1 |
| quickna.me's result over the mesh, `glass-tint-alpha-clear` | 5.2:1 | 7.2:1 | 4.5:1 |
| Placeholder in a glass field over the mesh | 4.7:1 | 7.3:1 | 4.5:1 |
| A selected piece against a resting one | 3.2:1 | 4.4:1 | 3:1 |
| `on-surface` on the mesh, worst colour | 5.6:1 | 7.8:1 | 4.5:1 |
| `primary` on the mesh, worst colour | 3.0:1 | 5.5:1 | 3:1 (large text only) |
| `on-surface-variant` on the mesh, worst colour | 3.0:1 | not used | Do not use |

So: **only glass you type in or read on the mesh is clear**, a button has the same tint on every page, words take the higher alpha, only the big names use `primary` on the mesh, and everything small on the mesh is `on-surface`. Two pairs sit under 3:1 by design. A row's fill against the canvas (`surface-container` on `surface`) only groups text that already passes, and a tag's fill only backs its label.

---

## 3. Typography Rules

A two-family system: an **editorial display serif** for presence, a **neutral grotesque** for everything functional. Both are variable fonts, self-hosted from this repository. (This system endorses Inter as the UI and body face, paired against a distinctive serif. The blanket "ban Inter" rule does not apply.)

- **Display: Fraunces** (`--font-display`, optical sizing on). Headings, names, row titles, blockquotes. Weight 500 for headings, **600 for names**, italic 400 for the second half of a name and for blockquotes. Track tight (`-0.02em`, names `-0.035em`) and lead tight.
- **Body and UI: Inter** (`--font-sans`). Weights 400, 500 and 600; **600 marks the current item and the primary action**. Leading `1.6`.
- **Mono** (`--font-mono`): the system monospace stack, no webfont.

**Type styles** live in `tokens.json`, named for their job: `hero-name`, `article-title`, `section-title`, `row-title`, `lead`, `meta`, `eyebrow`, `tag` and the rest. Large sizes are fluid: the token holds the cap and its usage note the full `clamp()`. `button-emphasized` is the twin of `button`: swap one for the other, don't invent weights between them.

- Page and article titles render in **`primary`**. The green *is* the hierarchy cue. Row titles, prose headings and the 404 title stay `on-surface`.
- **Names split in two:** the first part `primary` upright at 600, the second `on-surface` italic 400 (with `0.12em` right padding so the italic is not clipped). "Diab Neiroukh" splits at the space; "Ayooby" is "Ayoo" plus an italic "by"; "Quickname" is "Quickna" plus an italic "me".
- **Eyebrow:** uppercase, `primary`, weight 600, any icon sized `1em`. It labels "Error 404", tag pages and pages that set an `eyebrow` in front matter.
- **Measure:** one column, `44rem`, about 65 characters.

---

## 4. Material Glass

The one material, drawn by `js/glass.js`. It is for **controls**: the ones that float, and the social buttons.

### Where it goes
- **Over the mesh:** quickna.me's fields, button and result.
- **Social buttons, wherever they sit:** the same glass on the home page's mesh and at the foot of About.
- **Fixed to the screen, over a page:** the theme switch, the toolbar and what comes out of it.
- **Nothing else in a page's own content.** A `.btn` there is solid `primary-container` with a painted edge (`glass-rim`): the same shape, colour and press, no lens.
- **Never glass on glass.** Every toolbar item is its own piece; there is no bar behind them.
- Glass needs something behind it. Over the plain canvas it reads as a tinted lozenge, which is fine for a control at the edge of the screen; content passing under it is what brings it to life.

### How it looks
- **Tint:** `primary-container` for things to press, `primary` when active, `surface` for things to type in.
- **How clear:** an icon takes `glass-tint-alpha`; words, and any selected piece, take `glass-tint-alpha-text`. That is the same on every page, mesh or not, so a button never changes colour as you move between pages, and it is dense enough for anything that scrolls behind. `glass-tint-alpha-clear` is only for glass you type in or read on the mesh: quickna.me's fields and result.
- **Lens:** the edge curves all the way in to the middle of a piece, like a droplet (`glass-bevel-40`, `-56`), and stands `glass-extrusion-40` or `-56` tall, for pieces 40px and 56px high. That curve refracts what is behind it, with a little colour split (`glass-aberration`) and a slight blur (`glass-blur`).
- **Depth:** the tint deepens where the edge curves away (`glass-absorption`), as thick coloured glass does. It is what shows an edge on plain beige, where a white rim cannot.
- **Rim:** a thin light from the upper left, mirrored at the lower right (`glass-light-angle`). There is no drop shadow, ever: the edge does that work.

### How it behaves
- **Press:** the corners square off to `radius-pressed-40` or `-56`, the piece grows by `press-scale`, and the neighbours in its group give way so the row keeps its width. It never darkens and never ripples. A quick tap still shows, because a release waits for `press-release`.
- **Selection:** the tint goes from `primary-container` to `primary`, at least 3:1 apart in lightness, so it shows without colour vision. A label also goes to weight 600.
- **Merging:** pieces run together only while one is travelling (`glass-merge-travel`), and separate at rest.
- **Hidden pieces bead out** of the piece that owns them and sink back in: the toast comes out of Products. Their content appears last.

### Markup
```html
<div data-glass data-connected>
  <button data-piece>…</button>
  <button data-piece>…</button>
</div>
```
`data-glass` is one surface, `data-piece` a shape in it, `data-connected` makes the pieces give way to each other. `data-from="id"` hides a piece until it has `data-out`, then beads it out of that one. CSS lays the pieces out and sets their look through `--tint`, `--alpha`, `--pressed`, `--bevel`, `--extrusion` and the border radius; the script reads those. Give things that should never run together separate `data-glass` surfaces.

### Fallbacks
Without script or WebGL, and under Reduce Transparency, Increase Contrast or forced colours, `css/sage.css` draws every piece as a tinted pane with a rim (`glass-rim`), and `:active` does the press. Under the last three the tint is opaque.

---

## 5. Shape

- **Pills at rest** (`radius-full`): buttons, tags, fields, every piece of glass.
- **Squarer when pressed** (`radius-pressed-40`, `radius-pressed-56`).
- **Connected groups** sit `space-seam` apart and give way to each other's press.
- **Lists are one block, split:** `radius-list-outer` on the outside corners, `radius-list-inner` between rows, `space-cells` of canvas showing through.
- `corner-extra-small` inline code; `corner-medium` code blocks; `corner-large-increased` prose images.

---

## 6. Components

### Theme switch
Three connected glass buttons (sun, monitor, moon) fixed top right on every page, 40px tall, in a group labelled "Colour theme" with `aria-pressed` tracked. The selected one takes `primary`. The choice is stored in `localStorage`; System follows the OS live.

### Toolbar (ayoo.by)
Four connected glass buttons, fixed bottom centre on every page: Home, Blog, About and Products, `size-button-m` tall in the `button` style. The current one takes `primary` and `button-emphasized`.

Products has no page yet, so it is a button that shows the toast. Four short words is the limit: they have to fit a 320px screen.

### Toast
A glass pill that beads out of Products, says one short thing ("Coming soon") and sinks back after 2.6s. `role="status"`; it takes no clicks, so no links or errors in it.

### Social buttons
56px circles, `space-pieces` apart. Connected glass, **the same on the home page and at the foot of About**. 40px on very narrow or very short screens.

### Buttons
- **`.btn`:** `primary-container`, `size-button-s`. "Newer", "Older", "Back home", the tag index.
- **`.btn--primary`:** `primary`, `size-button-m`, weight 600. One per page: quickna.me's "Shorten", which is glass because it sits on the mesh.

In a page both carry `glass-rim`: light on the upper left and lower right, deeper colour just inside.

### Rows
A list is `.rows`, one rounded block of `.row` links in `surface-container`: title, date and reading time, a summary, up to three tags. The whole row is one link; the tags in it are plain spans. A row is too wide to grow, so only its corners move under a press. The **pager** at the foot of a post is the same block split down the middle: "← Newer" and "Older →".

### Tags
`secondary-container` pills. Labels inside a row, links in a post's header.

### Prose
`44rem`, `on-surface`, `1.35rem` between blocks. Links are `primary`, underlined in `outline-variant` that deepens on hover. Blockquotes are Fraunces italic behind a 3px `tertiary` rule. Inline code is `primary` on `surface-container-high`; code blocks are flat `code-bg`.

### Form (quickna.me)
Three glass fields (`.field`), `space-pieces` apart: tinted `surface`, `size-button-m` tall, with a 1px `outline` hairline round the lens so the edge holds 3:1 where the mesh is as pale as the glass. Placeholders are `on-surface` at 80%, and an `aria-label` repeats each one. "Shorten" is the same glass in `primary`, and the result arrives on a glass panel below it (`radius-list-outer`). A field does not press; it shows focus.

### States
- **Focus:** a 3px `on-surface` ring with `surface` either side of it, so it shows over the mesh, glass or a page. Never remove it.
- **Hover:** `state-hover` of the content colour over the fill, on devices that hover.
- **Pressed:** section 4. **Selected:** 3:1 apart in lightness and a heavier label, never hue alone.
- **Empty:** a calm lead line ("No posts yet, check back soon.").

---

## 7. Layout Principles

- **Home:** the mesh gradient fills the screen. Two names sit straight on it, each over its social buttons: **Diab Neiroukh**, whose name leads to About, then **Ayooby**, whose name says "Coming soon" for now. The toolbar and the theme switch float at the edges. One screen, no scroll (`100dvh`); on a short, wide screen the names sit side by side.
- **quickna.me:** the same mesh and theme switch, one name, a tagline and the form. It has no toolbar. A short screen scrolls.
- **Inner pages:** plain canvas, the name at the top left in the page (not on glass), one `44rem` column, and room at the bottom so the toolbar never covers the last line.
- **Floating controls keep `space-screen` from the edge.** Nothing else is fixed.
- **Full height uses `100dvh`**, never `100vh`. No horizontal scroll, ever.
- **The mesh gradient** is one fixed `<canvas data-sage-mesh>`, drawn by `js/stripe-gradient.js` and started by `mesh()` in `js/glass.js`, which rebuilds it when the theme changes. Its CSS paints a still gradient of the same colours for when it does not run.

---

## 8. Motion & Interaction

- **Springs** drive the glass (`spring-*`, damping ratio then stiffness, read from the tokens): `spring-press` for growth, `spring-squish` for corners, `spring-shove` for the neighbours, `spring-checked` for selection, `spring-expand` and `spring-collapse` for pieces coming out and going back.
- **CSS curves** (`tokens/motion.json`) are the same springs sampled for everything else: `ease-press`, `ease-squish`, `ease-checked` and `ease-effects`, each with its own `duration-*`. Colour and opacity use `ease-effects`, which never overshoots.
- **Entrances:** `.enter` rises 22px on the home page, quickna.me and the 404 page, staggered by `--d`. **Reveals:** `[data-reveal]` does the same once it scrolls into view. Content hides only when `html` has the `js` class, so **every page reads without JavaScript**. The theme switch and quickna.me's form need it to work.
- **Performance:** animate `scale`, `translate`, `rotate`, `opacity` and `border-radius`; colour may cross-fade. The glass draws only when something changes: a spring, a scroll, a mesh frame.
- **Reduced motion (non-negotiable):** the mesh never starts, springs jump to their end, and entrances show in their final state.

---

## 9. Anti-Patterns (Banned)

- No emojis as UI furniture; no purple or blue "AI" neon; no gradient text; no custom cursors.
- No generic placeholder names or fake round stats; no AI copywriting clichés ("Elevate", "Seamless", "Unleash"); no filler UI ("Scroll to explore").
- **Never a second accent hue.** `tertiary` stays in the sage hue.
- **Never glass on other glass**, and no glass in a page's own content but the social buttons. Never a glass panel holding more than a sentence or two.
- **Never a drop shadow or an outer glow.** Depth is the lens and its rim, or `glass-rim` painted inside a button on the page.
- **Never a ripple, and never darken a press.** It squares off and grows.
- **Never let hue alone mark a state.** A press changes shape; a selection changes lightness by 3:1.
- **Never lower a tint below its alpha token** to show more of the lens. The label stops being readable first.
- **Never small text in `primary` or `on-surface-variant` on the mesh.**
- **Never a raw tone where a role exists.**
- **Never hide content from readers without JavaScript**, strip the focus ring, drop the dark theme, or ship without the reduced-motion fallback.

---

## 10. Voice & Content

The site speaks in the first person, plainly, in British English ("Colour theme", "Match system theme"). Sentences are short and concrete, with no marketing words.

- Headings are sentence case: "About me", "Browse by tag", "Page not found".
- Leads are one plain sentence: "Notes on building software, design decisions, and whatever I'm learning this week."
- Controls are short and literal: "All posts", "Back home", "Newer" and "Older" around "Page 2 of 3", "Shorten".
- Errors are plain: "This page doesn't exist, or it moved." Unfinished destinations say "Coming soon".
- Dates are day, month, year. Rows abbreviate ("12 Nov 2026", "6 min"); post headers spell out ("12 November 2026", "6 min read").
- No exclamation marks. Use real names and real assets.

---

## 11. Iconography, Shapes & Brand Mark

- **Icons** are 20 Lucide icons (ISC) on a 24px grid at `stroke-width` 1.8, round caps and joins, `stroke="currentColor"`, inlined as `<svg class="ico" aria-hidden="true">`. Set `color`, never a fill.
- The set: social (github, linkedin, twitter, telegram, instagram, mail, globe, rss); theme (sun, monitor, moon); navigation (arrow-up-right, arrow-left, arrow-right, chevron-right); meta (calendar, clock, sparkles, tag); Labs (flask).
- Put the accessible name on the link or button, never the icon.
- **Shapes** are eight Material 3 Expressive shapes (`shapes/`, Apache-2.0): clover-4, cookie-4, cookie-9, flower, gem, pill, soft-burst, sunny. The sites no longer show them; they stay for covers and other artwork. Decoration only: never give one a meaning or use one as an icon.
- **Brand mark:** a minimal monoline double-headed eagle after the Eagle of Saladin, with a faintly tinted heraldic shield body. Embed `eagle-mark.svg` inline and colour it with CSS (`primary` in both themes); the shield tint follows `currentColor`. `eagle-light.svg` and `eagle-dark.svg` are self-contained tiles; the vector is the source of truth for the PNGs. Below about 32px the feather and tail lines blur, but the heads and shield hold.
- The marks are trademarks of Ayooby Ltd and not openly licensed (`LICENCE.md`): reproduce them unmodified, in their own colours, at natural proportions, with clear space. Do not recolour, redraw or animate them.

---

## 12. Source Files

This repository is the single source for Sage.

- `tokens/tokens.json`: every token with its usage note. Edit tokens here and nowhere else.
- `tokens/motion.json`: the springs as CSS curves. The Design System page has no motion family, so they live beside `tokens.json`.
- `tokens/tokens.css`: built from both with `bun run build` (`bun run check` fails when it is stale).
- `css/sage.css`: the components both sites share: focus, press, glass, theme switch, button, field, the name on the mesh.
- `js/glass.js`: the mesh starter and the glass. Its shader, renderer and springs are ported from Material Glass (`js/LICENSE-glass.txt`). `js/stripe-gradient.js` is the mesh itself.
- `fonts/`, `icons/`, `shapes/`: Fraunces and Inter (OFL), Lucide (ISC) and the M3 Expressive shapes (Apache-2.0).
- `eagle-*.svg`, `png/` and `favicons/`: the brand mark and its exports.
- `DESIGN.md`: this document, also published as the Design System's brand book.

ayoo.by and quickna.me each carry this repository as their `branding` submodule. ayoo.by adds its own components in `themes/sage/assets/css/main.css`; quickna.me lays its form out in its Worker.
