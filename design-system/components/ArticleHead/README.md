# ArticleHead

The centred head of a post or page: a backlink, a `primary` title and the meta row and tags for a post, or an eyebrow and lead for a page.

## Usage

- Posts (`layouts/blog/page.html`) and pages such as About (`layouts/page.html`).

## Markup

```html
<header class="article__head" data-reveal>
  <a class="backlink" href="/blog/">... All posts</a>
  <h1>Running HTTP/3 on a hardened NGINX</h1>
  <div class="article__meta"><span class="mi">... 12 November 2026</span><span class="mi">... 6 min read</span></div>
  <div class="tags" style="justify-content:center;margin-top:1.1rem"><a class="tag" href="/tags/nginx/">nginx</a></div>
</header>
```

## Tokens

- `max-width: 44rem`, centred, `2.6rem` above the prose.
- Title: `article-title` in `primary`. Meta: `article-meta` in `on-surface-variant`, each item led by its icon at `1em`.

## Do and Don't

- Do spell dates out here ("12 November 2026", "6 min read"); cards abbreviate.
