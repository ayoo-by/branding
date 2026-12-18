# SectionHead

The heading that opens a list page: a `primary` Fraunces title with an optional lead, or an eyebrow above it on the tag pages.

## Usage

- The blog list, sections, the tag index ("Tags", "Browse by tag") and a tag's page ("Tag", "#nginx").

## Markup

```html
<div class="head" data-reveal>
  <h2>Blog</h2>
  <div class="lead">Notes on building software, design decisions, and whatever I'm learning this week.</div>
</div>
```

## Tokens

- `.head`: `max-width: 60ch`, `2.75rem` above the content.
- Title: `section-title` in `primary`. Lead: `lead` in `on-surface-variant`, `1.5rem` below.
- Eyebrow: `eyebrow` in `primary`, uppercase, weight 600, icon `1em`.

## Do and Don't

- Do write headings in sentence case.
