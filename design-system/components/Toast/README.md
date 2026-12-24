# Toast

A glass pill with one short message. It comes out of Products in the toolbar and sinks back after 2.6 seconds.

## Usage

- "Coming soon", from anything marked `data-coming-soon`: the Ayooby name and Products in the toolbar.

## Markup

```html
<div class="toast" data-piece data-from="products" data-toast="Coming soon" role="status">Coming soon</div>
```

It sits in the same `data-glass` surface as the toolbar.

## Tokens

- `size-button-m`, `button`, tint `primary-container`: `glass-tint-alpha-clear` over the mesh, `glass-tint-alpha-text` over a page.

## Behaviour

- Out on `spring-expand`, back on `spring-collapse`; the words appear last. It takes no clicks or focus.

## Do and Don't

- Don't put links or errors in it.
