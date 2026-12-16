# swap-text

button and link labels that change without snapping. the old text is pulled away at once and the new text rises from below. `useSwapWidth` lets the element's width slide from the old size to the new one. built on react and gsap.

## what you need

- react
- gsap

## use it

copy the `src/` folder into your project, then:

```jsx
import SwapText from "./SwapText.jsx";
import useSwapWidth from "./useSwapWidth.js";

function Toggle({ label }) {
  const ref = useRef(null);
  useSwapWidth(ref, label);
  return (
    <button ref={ref} type="button">
      <SwapText text={label} />
    </button>
  );
}
```

## props

- `SwapText`: `text` (the label), `className`.
- `useSwapWidth(ref, text, duration)`: `ref` is the element whose width changes, `text` is the content that sets the width, `duration` in seconds, default `0.6`.

## notes

- the text does not rise on first render, only when it changes.
- with `prefers-reduced-motion`, width changes are instant. the rise animation is disabled by css.

## license

mit
