# Prose

The long-form column for posts and the About page: Inter body, Fraunces headings, `primary` links, a `tertiary` blockquote rule and One Dark code blocks pressed out of the page.

## Usage

- Post bodies (`layouts/blog/page.html`) and pages (`layouts/page.html`), wrapping the Markdown output.

## Markup

```html
<div class="prose" data-reveal>{{ .Content }}</div>
```

## Tokens

- Column: `max-width: 44rem`, centred, `prose` in `on-surface`, rhythm `1.35rem` between blocks.
- Headings: `prose-h2` and `prose-h3` in `on-surface`.
- Links: `primary`, underlined 1px in `outline-variant` at a 3px offset, deepening to `primary` on hover.
- Lists: markers in `tertiary`. Blockquote: Fraunces italic behind a 3px `tertiary` rule.
- Inline code: `primary` on `surface-container-high`, `corner-extra-small`. Code blocks: `code-ink` on `code-bg`, `corner-medium`, `neu-raised`.
- Images: centred, `corner-large-increased`, `neu-raised`. Rules: a 1px `outline-variant` hairline.

## Do and Don't

- Do keep body lines near 65 characters.
- Don't style Markdown output inline; extend `.prose` instead.
