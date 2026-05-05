# Contract: `useMotionPreference()`

**Path**: `landingPage/web/src/lib/motion.ts` (extended; existing module from F001)
**Type**: React hook, named export
**Consumers**: `<FeaturesScroller>`, `<HeroParallax>`, `<NavBlurOnScroll>`, doctor-cards section.

## Signature

```ts
export function useMotionPreference(opts?: {
  /** Ref to the timeline region whose internal focus should force static mode. Optional — when absent, the focus signal is ignored. */
  focusBoundaryRef?: React.RefObject<HTMLElement>;
}): MotionPreference;
```

`MotionPreference` is defined in `data-model.md`.

## Behavior

1. **SSR**: Returns `{ mode: 'static', signals: { reducedMotion: false, belowBreakpoint: false, keyboardFocusInside: false, forcedColors: false } }`. Avoids hydration mismatch.
2. **First effect tick**: Re-evaluates all signals from the live `window`/`document`. If any flips true, sets state once.
3. **Subscriptions**:
   - `window.matchMedia('(prefers-reduced-motion: reduce)')` → updates `signals.reducedMotion` on `change`.
   - `window.matchMedia('(max-width: 768px)')` → updates `signals.belowBreakpoint` on `change`. (Equivalent to `ResizeObserver` but cheaper.)
   - `window.matchMedia('(forced-colors: active)')` → updates `signals.forcedColors`.
   - `focusBoundaryRef.current.addEventListener('focusin'/'focusout', …)` → updates `signals.keyboardFocusInside`. Uses `:focus-visible` semantics (only keyboard focus, not click focus): the handler checks `document.activeElement.matches(':focus-visible')`.
4. **Computation**: `mode === 'animated'` iff every signal is `false`.
5. **Cleanup**: All listeners removed on unmount.

## Why `:focus-visible`, not all `focus`

Without this, clicking a button inside the timeline (which programmatically receives focus) would flip the section to static — which would feel like a glitch to a sighted mouse user. `:focus-visible` is the browser's own heuristic for "this user is navigating with the keyboard," which is exactly the population FR-016 protects.

## Test obligations

| Test | File | Asserts |
|---|---|---|
| Default returns animated | `unit/motion-preference.test.ts` | With all signals false, returns `mode: 'animated'`. |
| Reduced-motion forces static | same | Mocking matchMedia → mode flips to `'static'`. |
| Mobile breakpoint forces static | same | Mocking `(max-width: 768px)` matches → static. |
| Keyboard focus forces static | same | Dispatching a `focusin` whose target matches `:focus-visible` inside the boundary → static. |
| Click focus does NOT force static | same | A focus event whose target does NOT match `:focus-visible` (mouse click) → still animated. |
| Combination releases correctly | same | All three flip false in turn → mode returns to `'animated'`. |

## Failure modes

- **`focusBoundaryRef.current === null` during mount**: hook installs the focus listener lazily inside its `useEffect`, so a null ref simply skips the focus signal until the ref is populated. No crash.
- **`matchMedia` unavailable** (very old browser): returns `'static'` permanently. Constitution targets the latest two stable versions, so this is acceptable defensive default.
