# Toast

A glass pill with one short message. It comes out of the toolbar's bar and sinks back after 2.6 seconds.

## Usage

- "Coming soon", from anything marked `data-coming-soon`: the Ayooby name and "Products and services".

## Markup

```html
<div class="toast" data-piece data-from="toolbar-bar" data-toast="Coming soon" role="status">Coming soon</div>
```

It sits in the same `data-glass` surface as the bar.

## Tokens

- `size-button-m`, `button`, tint `primary-container` at `glass-tint-alpha-text`.

## Behaviour

- Out on `spring-expand`, back on `spring-collapse`; the words appear last. It takes no clicks or focus.

## Do and Don't

- Don't put links or errors in it.
