# Design System: Sage

Sage is the design language of Ayooby and ayoo.by: warm beige-white by day, deep navy by night, with one sage-green accent carried across both. Version 2 builds it from three materials, each with one job. **Liquid Glass** is the chrome that floats over content: the navbar, the theme switch, the hero stages and the toast. **Neumorphic surfaces** are the content on the canvas: cards, buttons, the pager, pills and the quickna.me form, extruded from the page and pressed back into it. **Material 3 Expressive** sets the colour roles, the corner scale, the shape morphs on press and selection, and the spring motion. Display type is an editorial serif, shadows are tinted to the canvas, and an animated mesh gradient behind the home page gives the clear glass something to bend. It is hand-built, framework-free and fully usable without JavaScript.

These are the usage rules for designers and agents. Every token lives in `tokens/tokens.json` (and the springs in `tokens/motion.json`), so the rules name tokens (`primary`, `surface-container-high`, `neu-raised`, `corner-medium`) instead of repeating what they hold. Where this document and the Sage theme code disagree, the theme code wins and this document gets fixed.

---

## 1. Visual Theme & Atmosphere

Sage feels like **a ceramics studio seen through a window**: the canvas is a matte glaze you could press a thumb into, the controls that float above it are panes of clear glass, and behind the glass, soft sage light flows past. Nothing shouts. Hierarchy comes from a confident editorial serif, one desaturated green and generous negative space, never from neon or size alone.

The three materials never mix on one surface. Glass floats; it never sits on the canvas alone and never on other glass. Neumorphic surfaces sit on the canvas; they never sit on glass, except inside an opaque tray that is canvas itself. Material 3 Expressive is not a surface at all: it is how every surface is coloured, shaped and moved.

The same identity holds in the dark: the beige canvas becomes a **deep navy**, the sage accent stays (lifted to tone 80 so it still reads), glass becomes a navy film, and neumorphism lights from a faint navy highlight. It reads as the same room with the lights down, not a different design.

- **Density: 3-4 (Gallery-airy to Daily-app balanced).** Large breathing room, one idea per zone, generous section padding. Content-dense pages (prose, card grids) tighten up but never crowd.
- **Variance: 4-5 (Composed, lightly asymmetric).** The home hero is two stacked glass stages floating over a mesh gradient that fills the page, each with a **centred** name and one asymmetric counterweight: a corner cut out of its bottom-right. Inner pages are calm: posts, pages and the 404 are centred, list heads sit left above their grid. This is intentional symmetry, not a default; do not force off-axis splits onto it.
- **Motion: 6 (Springy, perpetual, restrained).** M3 Expressive springs for everything that moves on interaction (a slight overshoot, then a settle); the mesh gradient's own slow flow behind the home page, and one gentle curve for the inner pages' shape drift; press and selection morph the corners. Movement is `transform`, `translate`, `opacity` and `border-radius` (the split hero's `flex-grow` is the one layout exception), always with a full reduced-motion fallback.

---

## 2. Colour Palette & Roles

One palette, two complete themes, written as **Material 3 colour roles**. Light (warm beige) is the base; dark (deep navy) keeps the sage accent. The default preference is **System** (`auto`): with no stored choice the page follows the OS. The theme is resolved before first paint, so nothing flashes.

**Sage is the only accent hue.** Every accent role (`primary`, `secondary`, `tertiary` and their containers) is generated from one HCT hue, 132.5, at different chroma: `primary` at 26, `secondary` at 12 and `tertiary` at 32. Tertiary stays in the sage hue on purpose, so the full M3 role set exists without a second accent. The neutrals are Sage's own: the light surfaces step from the beige (HCT hue 115.5, chroma 4.2) and the dark ones from the navy (hue 262.2, chroma 13.1). The one exception to all of this is One Dark syntax highlighting inside code blocks. Set every colour from a token, never a hard-coded copy of its value.

### Surfaces
- `surface`: the page canvas and the `theme-color` meta (`#f3f0e7` light, `#0f1622` dark). The ground every neumorphic surface is extruded from.
- `surface-container` to `surface-container-highest`: the M3 container ladder, stepped from the canvas. `surface-container-high` sits under inline code and the faint shapes on inner pages. `surface-container-low` is the opaque stand-in for glass under Reduce Transparency.
- `surface-dim`, `surface-bright`, `surface-container-lowest` and the three `inverse-*` roles complete the M3 set. The sites do not use them.

### Text and edges
- `on-surface`: primary text and any heading that is not accent. Off-black in light, **never pure `#000`**.
- `on-surface-variant`: everything secondary: leads, card summaries, inactive nav links, metadata (dates, reading time, pager labels, the hero-corner subtitle), pill text and placeholders. It replaces v1's `ink-soft` and `ink-faint`, so metadata now passes 4.5:1.
- `outline`: boundaries that must hold 3:1: the field indicator line, and every neumorphic edge under Increase Contrast.
- `outline-variant`: decorative hairlines only (prose `hr`, link underlines at rest). Never the only edge of a control.

### Accent roles
- `primary`: **the brand accent**. Section and article headings, the eyebrow, the hero first names, the nav brand's first word, links, the card foot, the backlink, the hero theme switch and Labs pill fill, filled buttons. Carries `on-primary` on a fill.
- `primary-container`: text selection (with `on-primary-container`).
- `secondary`: the keyboard focus ring.
- `secondary-container`: tags, the active navbar item and the selected nav theme option, so taxonomy and navigation read as one family. Always carries `on-secondary-container`.
- `tertiary`: prose list markers and the blockquote rule.
- `tertiary-container`: the hero corner circle on hover, the one vivid moment on a page. Carries `on-tertiary-container`.

### Materials, state and code
- `glass-fill`, `glass-fill-deep`, `glass-fill-clear`: the Liquid Glass fills for the navbar, the toast and the hero stages. Dark glass is the navy canvas at 62 to 78%, not Apple's grey, so night stays Sage's.
- `glass-rim`, `glass-highlight`: the 1px edge and the specular top line every glass shape carries, both drawn as inset shadows.
- `glass-overlay`, `glass-overlay-strong`: fills for anything placed on glass (nav links on hover, the nav theme switch track, hero social chips), so it reads as part of the material and never as a second glass layer.
- `neu-highlight`, `neu-shade`: the neumorphic light source (upper left) and shade (lower right), both from the canvas's own hue. The `neu-*` shadows restate them literally.
- `state-hover`, `state-focus`, `state-pressed`: M3 state layer opacities (8%, 10%, 10%), drawn in each control's own content colour.
- `mesh-1` to `mesh-4`: the four colours of the mesh gradient behind the home page and quickna.me, read by the library as `--gradient-color-1` to `4`. By day three sages and two beiges flow over each other (the deepest, `mesh-3`, is tertiary tone 70); by night two navies, the canvas and one sage inflection. They only ever fill that canvas, never text or controls.
- `code-bg`, `code-ink`: code blocks in both themes (One Dark; Hugo style `onedark`). The one dark island in light mode.

### Contrast
WCAG 2 ratios. Every text pair passes 4.5:1 in both themes: `on-surface` is at least 8.9:1 on any surface, `on-surface-variant` at least 4.8:1, `primary`, `secondary` and `tertiary` at least 4.8:1, and every `on-*` role on its fill at least 6.8:1. The focus ring (`secondary`) holds 4.8:1 light and 6.8:1 dark, `outline` 3.3:1 and 3.4:1, and every icon at least 4.2:1. These real pairs sit under 3:1 by design and stay as the theme has them:

| Pair | Light | Dark | Why it stays |
| --- | --- | --- | --- |
| `neu-shade` on `surface` | 1.50:1 | 1.13:1 | The neumorphic edge. No control depends on it alone: buttons carry a label, fields carry the `outline` indicator, cards are identified by their text, and Increase Contrast adds an `outline` edge to every one. |
| `neu-highlight` on `surface` | 1.14:1 | 1.23:1 | The other half of the same edge. |
| Selected nav theme option on its track | 1.16:1 | 1.50:1 | Selection also squares the option's corners (`corner-medium` against round) and recolours its icon, and the button carries `aria-pressed`. |
| Selected hero theme option on the switch | 1.63:1 | 1.39:1 | As above; the selected icon is full `on-primary` against 74% for the rest. |
| `secondary-container` tag fill on `surface` | 1.19:1 | 1.94:1 | The fill is a backing; the tag's text carries it at 6.9:1 and 7.2:1. |
| `outline-variant` on `surface` | 1.41:1 | 1.80:1 | Decorative hairlines only. |
| `primary` on clear glass over `mesh-3` | 3.61:1 | 9.30:1 | Only the hero names use `primary` on the stages, and they are large text, which needs 3:1. |

Text over the moving mesh is checked against its darkest colour, `mesh-3`, where `on-surface-variant` falls to 3.6:1 through clear glass and 3.0:1 in the corner cut-out (light). So small text on the stages and in the cut-out is `on-surface` (at least 5.5:1), and `on-surface-variant` or `primary` appear there only at large sizes. When building something new, keep text on the roles above and give any control that relies on its edge an `outline`.

---

## 3. Typography Rules

A two-family system: an **editorial display serif** for presence, a **neutral grotesque** for everything functional. Both are variable fonts, self-hosted from this repository (section 10). (Note: this system endorses Inter as the UI and body face. It is the real, intentional choice here, paired against a distinctive serif rather than used as the headline face. The blanket "ban Inter" rule does not apply to this system.)

- **Display: Fraunces** (`--font-display`, optical sizing on, weight 100 to 900). Headings, the brand, the hero names, card titles, the hero-corner title, blockquotes. Weight 500 for headings, **600 for the hero names and the nav brand** (M3 Expressive's emphasised display), italic 400 for the second half of a name and for blockquotes (the italic is optical-size only, so it is always 400). Track tight (`-0.02em`, the hero `-0.035em`) and lead tight (`1.05`, the hero `1.02`). Weight and the `primary` colour drive hierarchy, **not screaming size**.
- **Body and UI: Inter** (`--font-sans`, weight 100 to 900). Body copy, nav, buttons, meta, pills. Weights 400, 450, 500 and 600; 450 is a real step (nav links, pills) and **600 is the emphasised weight** M3 Expressive uses for selection and primary actions. Leading `1.6`, antialiased.
- **Mono** (`--font-mono`): the system monospace stack, no webfont.

**Type styles** live in `tokens.json`, named for their job: `hero-split-name`, `article-title`, `section-title`, `card-title`, `lead`, `meta`, `eyebrow`, `tag` and the rest. Large sizes are fluid: the token holds the cap and its usage note the full `clamp()`. Two styles are M3 Expressive's emphasised twins: `nav-link-emphasized` (the active nav item) and `button-emphasized` (a filled button's label). Swap a style for its twin; don't invent intermediate weights.

- Headline colour is part of the type system: section and article headings render in **`primary`**, not ink. The green *is* the hierarchy cue. Card titles, prose headings and the 404 title stay `on-surface`.
- Names split in two: the first part `primary` upright at 600, the second `on-surface` italic 400 (with `0.12em` right padding so the italic is not clipped). "Diab Neiroukh" splits at the space; "Ayooby" is "Ayoo" plus an italic "by" with no space; "Quickname" is "Quickna" plus an italic "me".
- **Eyebrow:** the `eyebrow` style, uppercase, `primary`, weight 600, any icon sized `1em`. It labels "Error 404", tag pages and pages that set an `eyebrow` in front matter.
- **Measure caps:** prose `44rem`, leads and heads `60ch`. Keep body lines to about 65 characters.

---

## 4. Component Stylings

### Three Materials (learn these first)
Every surface is one of three recipes. Reuse them; don't reinvent one per component.

**Liquid Glass** (`.glass`, for chrome that floats). Fill `glass-fill`; `backdrop-filter: blur(glass-blur) saturate(glass-saturate) contrast(glass-range)` with its `-webkit-` twin, **always**; then one `box-shadow` stack: `glass-shadow`, an inset 1px `glass-rim` and an inset 1px top line in `glass-highlight`. Variants: `.glass--deep` (`glass-fill-deep`, `glass-blur-deep`, `glass-shadow-deep`) for the toast; `.glass--clear` (`glass-fill-clear`, `glass-blur-clear`, `glass-saturate-clear`) for the hero stages, which float over the mesh gradient and carry large bold names.
- Glass needs something behind it: the mesh gradient on the home page and quickna.me, the faint shapes and scrolling content on inner pages. Over flat `surface` alone it reads as a pale box.
- **The lens** (`js/backdrop.js`, for the clear hero stages). Mark a stage `data-sage-lens` and its glass moves to a `.lens` layer clipped to the stage's outline, with the 1px `glass-rim` drawn as an SVG stroke along every edge. A child marked `data-sage-cutout` (the hero corner) is cut out of that outline at the bottom-right, with its own corner radius on all three curves, so it sits on the mesh, not on the glass. In Chromium the layer's backdrop also runs through an SVG displacement map, taken from the outline itself, that bends whatever passes under a band about 40px wide along every edge, the way a thick pane does; Safari and Firefox cannot filter a backdrop with SVG and keep the plain blur. The stage gets `.has-lens` and hands its own glass to the layer; without the script it keeps the plain clear glass and the corner sits on it.
- **Never glass on glass.** Anything placed on glass (nav links, the nav theme switch, the hero social chips) uses `glass-overlay`, and `glass-overlay-strong` when hovered or pressed.
- Tint at most one control per glass surface: the hero theme switch (and, on the second stage, the Labs pill) is `primary` glass with `on-primary` icons.

**Neumorphic** (`.neu`, for content on the canvas). Fill `surface`, no border, `corner-large-increased`, `box-shadow: neu-raised`. The surface is the canvas, lit from the upper left: it reads as pressed out of the page. Raised (`neu-raised`, `neu-raised-lg`) is for things you press; inset (`neu-inset`, `neu-inset-sm`, `.neu--inset`) is for things you type into or read from, and for a raised surface while it is held. Under the pointer a raised surface extrudes further (`neu-raised-xl`) instead of floating.
- Neumorphism only works on its own colour. It never sits on glass, except inside an opaque tray that is `surface` itself (the quickna.me form). The hero corner circle sits in the cut-out, on the mesh, which is the home page's canvas.

**Material 3 Expressive** (how everything is coloured, shaped and moved): the colour roles (section 2), the corner scale (below), state layers in each control's content colour (`state-hover`, `state-pressed`), press and selection morphs, and springs (section 6).

### Corner Scale (M3 Expressive)
`corner-extra-small` inline code; `corner-small` tags; `corner-medium` code blocks, and the shape a round control morphs to while pressed or when selected; `corner-large` fields and the corner circle's hover morph; `corner-large-increased` the neumorphic primitive, pager blocks and prose images; `corner-extra-large` the form tray and a pressed card; `corner-extra-large-increased` cards at rest; `corner-extra-extra-large` the hero stages; `corner-full` every button, chip, the navbar and its links, the theme switch and the toast. Circles (social chips, the corner circle) use 50%. Round for what you press, squarer for what labels: tags at `corner-small` against round buttons is M3 Expressive's round-square tension, on purpose.

### Buttons
- **Raised** (`.btn`): the default. A neumorphic pill: `surface` fill, `on-surface` label in the `button` style, `neu-raised`, at least 2.75rem tall. It pages the blog list: "Newer" and "Older" either side of a `.pill` counter, each at its own width.
- **Filled** (quickna.me's "Shorten"): `primary` fill, `on-primary` label in `button-emphasized`, still extruded with `neu-raised`, because it sits in a neumorphic tray.
- Hover draws the state layer (`state-hover` of the label colour). **Pressed sinks it**: `neu-inset-sm`, `scale(0.98)` and the press morph to `corner-medium`, all on the fast spatial spring. **No outer glow, no custom cursor.**

### Pills & Tags
- `.pill`: a shallow inset well (`neu-inset-sm`) on `surface`, `on-surface-variant` text in the `pill` style. It is read, not pressed: the blog list's "Page 2 / 3" counter.
- `.tag`: an M3 chip: `secondary-container` with `on-secondary-container` text, the `tag` style, `corner-small`. Cards show up to three as plain spans (no link inside the card link); a post header lists all of them as links, which take a state layer on hover and morph to `corner-extra-small` while pressed. The **active nav item shares this fill**.

### Navbar (inner pages: a floating Liquid Glass capsule)
- Regular glass at `corner-full`: `glass-fill`, `glass-blur`, `glass-saturate`, `glass-range`, rim, specular line and `glass-shadow`.
- **Scroll edge:** past `scrollY > 12` it gets `.is-stuck`: the shadow deepens to `glass-shadow-deep`, and a soft scroll-edge band (a 6px blur fading from 88% `surface` to nothing) appears behind it, so content scrolling under the bar softens instead of meeting a divider. Sticky at `top: 0`, `z-index: 50`.
- The brand is Fraunces 600 (`brand`), its `<b>` first word `primary`. Links are `nav-link` in `on-surface-variant` on glass: hover adds `glass-overlay`, press adds `glass-overlay-strong` and morphs to `corner-medium`. The active link is the M3 navigation indicator: `secondary-container`, `on-secondary-container`, `nav-link-emphasized`.
- **Mobile (760px and below):** the surname collapses to an initial ("N.") and the three-way switch becomes one cycle chip, so the bar stays one row. The home page has no navbar.

### Theme Switcher (an M3 Expressive connected toggle group)
- Three icon buttons (sun, monitor, moon), 2.25rem, in a group labelled "Colour theme", `aria-pressed` tracked. The choice is stored in `localStorage`; System follows OS changes live.
- Options are round at rest, square their corners to `corner-small` while pressed, and settle on **`corner-medium` when selected**: M3 Expressive swaps round for square on selection. Hover draws the state layer.
- **Two surface treatments by context.** On the nav it sits on glass: an overlay track (`glass-overlay`), `on-surface-variant` icons, the selected option on `secondary-container` with an `on-secondary-container` icon. On the **home hero** it is the stage's one tinted control: `primary` glass with a specular line, icons `on-primary` at 74%, the selected option on `on-primary` at 20% with a full `on-primary` icon. Both are correct. Match the surface to the surroundings.
- **Mobile:** the nav shows one `.theme-cycle` chip, an overlay fill with the current preference's icon, cycling light, system, dark. The hero keeps the three-way switch at every width.
- The second hero stage carries the Labs pill in the hero's tinted style: two links (github, flask) to Ayoo by Labs under one continuous selected fill, kept round. It is not a theme control.

### Social Chips
- Circles, 2.75rem, `on-surface` icons. **On the canvas** (the About page) they are neumorphic: `surface`, `neu-raised`, extruding to `neu-raised-lg` on hover. **On a hero stage** they sit on glass: `glass-overlay`, `glass-overlay-strong` and a 2px lift on hover, no shadow.
- Both turn the icon `primary` on hover and morph to `corner-medium` while pressed (the neumorphic one sinks to `neu-inset-sm`).

### Cards (neumorphic, content)
- `surface` at `corner-extra-large-increased`, `1.6rem` padding, `neu-raised-lg`, no border. Grids leave `1.75rem` between cards so the shadows have room.
- Hover: extrude to `neu-raised-xl` and rise 2px, the title turns **`primary`**, the foot arrow moves `translate(3px, -3px)`. Pressed: sink to `neu-inset`, morph to `corner-extra-large`, `scale(0.99)`. Default spring for shape, default effects spring for shadow and colour.
- Anatomy: `on-surface-variant` meta (date, reading time), a `card-title` in `on-surface`, an `on-surface-variant` summary, up to three tags, and a `primary` "Read post" foot pinned to the bottom. The whole card is one link; nothing clickable inside.

### Prose (long-form: blog post, About)
- Centred, `max-width: 44rem`, the `prose` style in `on-surface`, rhythm `.prose > * + * { margin-top: 1.35rem }`, `prose-h2` and `prose-h3` in `on-surface`.
- **Links:** `primary`, underlined in `outline-variant` that deepens to `primary` on hover (offset 3px, 1px thick).
- **Blockquote:** Fraunces italic behind a 3px `tertiary` rule. **Inline code:** `primary` on `surface-container-high`, `corner-extra-small`. **Code blocks:** `code-ink` on `code-bg`, `corner-medium`, `neu-raised`: a dark slab pressed out of the page.
- List markers are `tertiary`; images centred at `corner-large-increased` with `neu-raised`; `hr` an `outline-variant` hairline.

### Article Head, Backlink & Pager
- Post headers are centred at `44rem`: backlink, the `primary` `article-title`, an `on-surface-variant` meta row (date, reading time, author), then the tags. A page swaps backlink and meta for an optional eyebrow and a `lead`.
- **Backlink:** `primary` in `link-strong`, led by arrow-left, which nudges `-3px` on hover. "All posts", "Back home". One per page, never underlined.
- **Post pager:** two neumorphic blocks (`.neu`), an `on-surface-variant` label over an `on-surface` title. "← Newer" on the left goes to the newer post, "Older →" on the right to the older one (text arrows, not icons). The links are block-level, so the focus ring wraps the whole block; hover extrudes a block to `neu-raised-xl`, press sinks it to `neu-inset` at `corner-large`.

### Toast
- A bottom-centre deep glass capsule (`glass-fill-deep`, `glass-blur-deep`, `glass-shadow-deep`, rim and specular line, `on-surface` text) with `role="status"`. A `[data-coming-soon]` link shows "Coming soon"; it rises 1rem and scales from 0.96 on the default spatial spring and leaves after 2.6s. It takes no clicks or focus, so no links or errors in it.

### Form (quickna.me)
- The form is a **neumorphic tray resting on the glass stage**: opaque `surface` at `corner-extra-large`, `1.25rem` padding, `neu-raised-lg`. Being canvas, it lets its children be true neumorphism without breaking the glass rule.
- **Fields** are inset wells: `surface`, `neu-inset`, `corner-large-increased`, at least 3rem tall, placeholders in `on-surface-variant`. Each carries an M3 active indicator: a 1px `outline` line along the bottom (3:1), which turns 2px `primary` on focus, beside the focus ring. That line gives the field an edge that passes on its own.
- The filled "Shorten" button (see Buttons) and a status line in `on-surface-variant`, whose link is `primary`.

### States
- **Focus (a11y):** the M3 ring: `3px solid` `secondary`, `2px` offset, `corner-small` on every link, button, input and `[tabindex]` via `:focus-visible`; elements with their own radius keep it, so the ring follows pills, chips and cards. Never remove it.
- **Selection:** `primary-container` background, `on-primary-container` text.
- **Hover:** the M3 state layer (`state-hover` of the content colour) on controls; neumorphic surfaces extrude further; a card title turns `primary`. **Pressed:** raised surfaces sink inset and round controls morph to `corner-medium`. No visited states.
- **Selected:** a fill change plus a shape change (round to `corner-medium`), never colour alone.
- **Empty:** a calm lead line, not an icon dump ("No posts yet, check back soon."). **Not ready:** the "Coming soon" toast.

---

## 5. Layout Principles

- **Container:** `.wrap` caps at `maxw`, centred, `padding-inline: clamp(1.1rem, 4vw, 2.5rem)`.
- **Section rhythm:** `padding-block: clamp(3.5rem, 8vw, 6.5rem)`; section heads (`60ch`) sit `2.75rem` above their content.
- **Grid over flex maths:** card grids are `repeat(auto-fill, minmax(min(100%, 18rem), 1fr))`, `gap: 1.75rem`, collapsing to one column by themselves. **No `calc()` percentage hacks, no fixed "3 equal columns."** Two cards sit left-aligned, not stretched. The blog shows 9 cards a page; pagination appears only past that.
- **Hero composition (signature): the split two-stage hero.** The home page is one `.hero--split`. The mesh gradient fills the whole viewport behind it, and two clear glass stages at `corner-extra-extra-large` float over it, one above the other, with a gap between them:
  - **Diab Neiroukh** (personal): the theme switch, the name linking to About, the social row, and a "Field notes" corner to the blog. **Ayooby** (company): the Labs pill, email and GitHub chips, and a "Products and services" corner; its name and corner show the "Coming soon" toast for now.
  - Each corner is cut out of its stage's glass by the lens, so it sits on the mesh: a neumorphic circle with arrow-up-right, a `corner-title` and an `on-surface` subtitle. On hover the circle morphs to a `corner-large` square in `tertiary-container`, tilting 8 degrees. It is the stage's counterweight; keep the names centred.
  - Hover a stage with a pointer, or tap its background on touch, and it expands to about 60/40 on the default spatial spring. A second tap collapses it; taps on links and buttons are left alone.
- **The mesh gradient:** one fixed, full-viewport `<canvas data-sage-mesh>` behind the stages, drawn by `js/stripe-gradient.js` (Stripe's WebGL gradient) in `mesh-1` to `mesh-4` and started by `js/backdrop.js`, which rebuilds it when the theme changes. Its CSS paints a static diagonal gradient of the same four colours, which is what shows without script, without WebGL and under reduced motion. quickna.me uses the same canvas behind its single stage.
- **Inner pages** carry a faint pair of Material 3 Expressive shapes (`surface-container-high` and `secondary-container`) at the top, masked out towards the content, behind the navbar and the page head.
- **No-scroll home:** `body.is-home` is `height: 100dvh; overflow: hidden`, a flex column the hero fills. The landing page never scrolls; inner pages scroll under the sticky nav.
- **Full height uses `100dvh`.** **Never `h-screen` or `100vh`** (the iOS Safari toolbar jump).
- **No overlapping content.** Every element owns a clean zone; only the mesh, the decorative shapes and the glass's own light sit behind content, never text over text or text over image.
- **Responsive collapse:** at 760px and below the nav compacts. From 640px up the corner's cut radius grows from 2rem to 3rem. At 620px and below the stage radius and the corner's cut radius drop to 1.75rem and the corner's text hides, leaving the circle. Multi-column becomes single column. No horizontal scroll, ever.

---

## 6. Motion & Interaction

- **Springs (M3 Expressive):** `tokens/motion.json` holds the expressive motion scheme as CSS `linear()` curves with their settle durations. **Spatial** springs (position, size, rotation, corner radius) overshoot slightly; **effects** springs (colour, opacity, shadow) never do. Each comes in three speeds:
  - `spring-fast-spatial` (421ms) for small controls: buttons, chips, the theme switch, the press morph. `spring-fast-effects` (150ms) for their state layers and colours.
  - `spring-default-spatial` (476ms) for partial-screen motion: cards, the corner circle, the split hero's expand, the toast. `spring-default-effects` (231ms) for card shadows and title colour, the scroll edge.
  - `spring-slow-spatial` (656ms) for full-screen motion: entrances and scroll reveals. `spring-slow-effects` (327ms) for fades.
  - Always pair a curve with its own duration token (`transition: border-radius var(--spring-fast-spatial-duration) var(--spring-fast-spatial)`).
- **Ambient loops:** the mesh gradient flows continuously on its own WebGL noise. The inner pages' two shapes drift on `ease-ambient` (a sine curve, the one non-spring timing), 44s and 50s, `infinite alternate`, translating a few percent and turning up to 60 degrees. Neither overshoots, because both loop.
- **Morphs:** pressed round controls take `corner-medium`; a selected theme option settles on `corner-medium`; a pressed card takes `corner-extra-large`; the hero corner circle becomes a `corner-large` square on hover. Radius changes ride the spatial spring of the component's size.
- **Entrances:** `.enter` (`fade-up`, 22px, on the slow spatial spring) and `.enter--fade` (`fade-in`, slow effects spring), **staggered** by inline `--d` delays (the hero cascades from 0.08s to 0.5s). CSS only, on the home hero and the 404 page. These two are the only entrances.
- **Scroll reveals:** `[data-reveal]` fades up 26px on the slow spatial spring once 8% is in view (IntersectionObserver, observed once; without it everything shows). Grid cards stagger by `--d: (index mod 3) × 0.06s`. Content is hidden only when `html` has the `js` class, which `theme-init.js` sets before first paint, so **pages are fully usable without JavaScript**. Reveals animate the separate `translate` property, leaving `transform` free, so a revealed card still lifts and presses.
- **Micro-interactions:** card foot `translate(3px, -3px)`, corner arrow tilt, backlink `-3px`, corner chevron `2px`, hero social chips lift 2px. Glass does not move on hover; neumorphism extrudes instead of lifting.
- **Performance discipline:** move things **only with `transform`, `translate`, `opacity` and `border-radius`**. Colour, background and shadow may cross-fade; never animate `top`, `left`, `width` or `height`. The one sanctioned layout animation is the split hero's `flex-grow`. Each shape gets its own GPU layer (`will-change: transform`). The lens redraws its displacement map only when a stage settles at a new size; while the stage springs, the old map stretches with it.
- **Reduced motion (non-negotiable):** under `prefers-reduced-motion: reduce` every animation and transition is cut to `0.01ms`, the mesh never starts (its canvas shows the still gradient), the inner pages' shapes hold still, entrances and reveals show in their final state, press scales are dropped and smooth scrolling turns off. Ship this fallback every time.
- **Reduce Transparency and Increase Contrast:** under `prefers-reduced-transparency: reduce` glass, the lens layer included, turns opaque `surface-container-low` with no backdrop filter, and the scroll edge becomes a solid band. Under `prefers-contrast: more` glass takes an `outline` rim and every neumorphic surface an `outline` edge.

---

## 7. Anti-Patterns (Banned)

**Universal (kept from the base discipline):**
- No emojis as UI furniture; no purple or blue "AI" neon; no oversaturated accents.
- **No pure black:** `on-surface` is an off-black in light, and the dark canvas is navy.
- No neon or outer-glow shadows; no gradient text on large headers; no custom mouse cursors.
- No broken Unsplash links: use real assets, `picsum.photos`, or inline SVG.
- No overlapping text or images; no fixed "3 equal cards" feature row; no `calc()` percentage layout hacks.
- No generic placeholder names ("John Doe", "Acme", "Nexus") or fake round stats ("99.99%").
- No AI copywriting clichés ("Elevate", "Seamless", "Unleash", "Next-Gen"); no filler UI ("Scroll to explore", bouncing chevrons).
- No `h-screen` or `100vh` for full height: use `100dvh`.

**Sage-specific (these protect the identity: break one and it stops being Sage):**
- **Never a second accent hue.** Every accent role comes from the sage hue; `tertiary` included.
- **Never mix materials on one surface.** No glass on the canvas alone, no glass on glass, no neumorphism on glass except inside an opaque `surface` tray. Anything on glass uses a `glass-overlay` fill.
- **Never a raw tone where a role exists.** Use `primary`, `on-surface-variant`, `secondary-container`; never a hex or a v1 name (`sage-600`, `ink-faint`).
- **Never an untinted or neutral drop shadow.** Neumorphic shadows come from the canvas's own hue; glass shadows are warm green in light and black in dark. A flat grey `box-shadow` instantly reads as generic.
- **Never let colour alone mark a state.** Selection and press also change shape (round to `corner-medium`) or depth (raised to inset).
- **Never move anything with a property other than `transform`, `translate`, `opacity` or `border-radius`** (the split hero's `flex-grow` is the one exception), never use a spring that overshoots for colour or opacity, and never ship without the full `prefers-reduced-motion` fallback.
- **Never hide content from readers without JavaScript.** Scope any hidden start state to `.js`, as `[data-reveal]` does.
- **Never drop the dark theme or break accent parity.** Both themes are complete and the sage accent survives the switch. Resolve the theme before first paint: no flash.
- **Never strip the `:focus-visible` ring**, the glass rim or its specular line.
- **Don't break the hero composition.** Two stages floating over the mesh gradient, each name centred, each with one corner cut out as its counterweight. No off-centre names, no third stage, no call-to-action button.

---

## 8. Voice & Content

The site speaks in the first person, plainly, in British English ("Colour theme", "Match system theme"). Sentences are short and concrete, with no marketing words.

- Headings are sentence case: "About me", "Field notes", "Products and services", "Browse by tag", "Page not found".
- Leads are one plain sentence: "Notes on building software, design decisions, and whatever I'm learning this week."
- Links and controls are short and literal: "Read post", "All posts", "Back home", "Newer" and "Older" around "Page 2 / 3", "← Newer" and "Older →" between posts, "Shorten".
- Errors are plain: "Error 404", "Page not found", "This page doesn't exist, or it moved." Unfinished destinations say "Coming soon".
- Dates are day, month, year. Cards abbreviate ("12 Nov 2026", "6 min"); post headers spell out ("12 November 2026", "6 min read").
- No exclamation marks. Use real names and real assets.

---

## 9. Iconography, Shapes & Brand Mark

- **Icons** are 20 Lucide icons (ISC) on a 24px grid at `stroke-width` 1.8, round caps and joins, `stroke="currentColor"`, inlined by the theme's icon partial as `<svg class="ico" aria-hidden="true">`. Set `color`, never a fill; size them in `em` or `rem`.
- The set: social (github, linkedin, twitter, telegram, instagram, mail, globe, rss); theme (sun, monitor, moon); navigation (arrow-up-right, arrow-left, arrow-right, chevron-right); meta (calendar, clock, sparkles, tag); Labs (flask).
- Put the accessible name on the link or button, never the icon. No emoji as icons.
- **Shapes** are eight Material 3 Expressive shapes (`shapes/`, Apache-2.0, generated from the AndroidX MaterialShapes definitions): clover-4, cookie-4, cookie-9, flower, gem, pill, soft-burst, sunny. Each is a 100 by 100 path in `currentColor`. They are decoration only: the faint inner-page pair, coloured by role. Never give a shape a meaning, never put one behind body text at full strength, and never use one as an icon.
- **Brand mark:** a minimal monoline double-headed eagle after the Eagle of Saladin, with a faintly tinted heraldic shield body. Embed `eagle-mark.svg` inline and colour it with CSS (`primary` in both themes); the shield tint follows `currentColor`. `eagle-light.svg` and `eagle-dark.svg` are self-contained tiles; the vector is the source of truth for the PNGs. Below about 32px the feather and tail lines blur, but the heads and shield hold.
- The marks are trademarks of Ayooby Ltd and not openly licensed (`LICENCE.md`): reproduce them unmodified, in their own colours, at natural proportions, with clear space. Do not recolour, redraw or animate them.

---

## 10. Source Files

This repository is the single source for Sage.

- `tokens/tokens.json`: every token (38 colours in light and dark, type styles, the corner scale, neumorphic and glass shadows, glass values, state layers, spacing) with its usage note. Edit tokens here and nowhere else.
- `tokens/motion.json`: the M3 Expressive springs and the ambient curve. The Design System page has no motion family, so they live beside `tokens.json`.
- `tokens/tokens.css`: built from both with `bun run build` (`bun run check` fails when it is stale): the `@font-face` rules, light values on `:root`, dark values on `:root[data-theme="dark"]`, and the shared values (corners, glass, state, springs, font stacks). ayoo.by carries this repository as its `branding` submodule and mounts `tokens/`, `fonts/`, `icons/` and `shapes/` under `assets/sage/` (`favicons/` goes to the site root); the theme's `main.css` imports `tokens.css` from there. quickna.me imports the same files as Worker modules.
- `fonts/`: Fraunces (roman and italic) and Inter as variable woff2, latin and latin-ext subsets, under the SIL Open Font Licence (`OFL-Fraunces.txt`, `OFL-Inter.txt`).
- `icons/`: the 20 Lucide SVGs, ISC (`icons/LICENSE`).
- `shapes/`: the eight Material 3 Expressive shapes, Apache-2.0 (`shapes/LICENSE`).
- `eagle-*.svg`, `png/` and `favicons/`: the brand mark and its exports.
- `DESIGN.md`: this document, the one prose reference, also published as the Design System's brand book.
