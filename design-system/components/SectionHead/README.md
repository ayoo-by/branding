# SectionHead

The heading that opens a list page: a `primary` Fraunces title with an optional lead, or an eyebrow above it on the tag pages.

## Usage

- The blog list, sections, the tag index ("Tags", "Browse by tag") and a tag's page ("Tag", "#nginx").

## Markup

```html
<div class="head" data-reveal>
  <h1>Blog</h1>
  <div class="lead">Notes on building software, design decisions, and whatever I'm learning this week.</div>
</div>
```

## Tokens

- The page's `44rem` column, `2rem` above the content.
- Title `section-title` in `primary`; lead `lead` in `on-surface-variant`; eyebrow `eyebrow` in `primary`, icon `1em`.

## Do and Don't

- Do write headings in sentence case.
