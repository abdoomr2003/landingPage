# Contract: `<FeaturesScroller>`

**Path**: `landingPage/web/src/components/animations/FeaturesScroller.tsx`
**Type**: React client component, default export
**Loaded via**: `next/dynamic(() => import('@/components/animations/FeaturesScroller'), { ssr: false, loading: () => <FeaturesScrollerStatic/> })` from `components/sections/features.tsx`

## Purpose

Render the GSAP-powered, scroll-pinned, scrubbed timeline that walks the user through the patient and admin app screens in one continuous pinned segment. Falls back to `<FeaturesScrollerStatic>` whenever the unified motion gate (see `motion-preference.md`) returns `'static'`.

## Props

```ts
interface FeaturesScrollerProps {
  /** Children rendered as the static fallback. MUST be <FeaturesScrollerStatic/> in practice. */
  children: React.ReactNode;
}
```

The component reads `timeline-config.ts` directly for the segment array — segments are NOT a prop. This is deliberate: the static fallback iterates the same array, and accepting an array prop would invite drift between the two paths.

## Behavior contract

1. **SSR-safe**: When rendered on the server (or before first effect tick), returns `<FeaturesScrollerStatic>`. No `window`/`document` access in the render path.
2. **Mode resolution**: On mount, calls `useMotionPreference()`. If `mode === 'static'`, returns the children unchanged and never imports GSAP.
3. **GSAP load**: If `mode === 'animated'`, calls `loadScrollEngine()` from `lib/lazy-gsap.ts` once. The promise is memoized — repeated mode flips do not re-fetch.
4. **Pin geometry**: Creates one `ScrollTrigger` with:
   - `trigger: <section ref>`
   - `start: 'top top'`
   - `end: \`+=\${segments.length * window.innerHeight}\`` (1 viewport per segment per FR-021; the `+=N*100%` syntax is acceptable too)
   - `pin: true`
   - `scrub: 0.5` (pure scrub — see Q1 = A in spec; no `snap`)
   - `invalidateOnRefresh: true`
5. **Master timeline**: One `gsap.timeline()` with `segments.length - 1` crossfade transitions. Each transition:
   - Fades out the current screen image, fades in the next, in `0.5` timeline units.
   - Slides the current copy block out by `±64px * getRtlSign()`, fades it; slides the next in from `∓64px * getRtlSign()`, fades it in.
   - Updates `StepIndicatorState` via the timeline's `onUpdate`.
6. **RTL handling**: On every timeline rebuild (initial mount + on `<html dir>` MutationObserver fire — FR-017), recomputes the sign and recreates the timeline. ScrollTrigger is preserved; only the timeline tweens are rebuilt.
7. **Image preload**: First two images are rendered with `<Image priority>` inside `<FeaturesScrollerStatic>` (which is also the SSR markup). On `ScrollTrigger.onToggle` with `isActive: true`, injects `<link rel="preload" as="image" href={…}>` for segments 2..N into `document.head`.
8. **Cleanup**: On unmount or mode flip to `'static'`:
   - Calls `scrollTrigger.kill()` and `timeline.kill()`.
   - Removes injected preload `<link>` elements (tracked in a `Set<HTMLLinkElement>`).
   - Disconnects the `<html dir>` `MutationObserver`.
9. **No layout shift**: The component's outermost `<section>` has the same dimensions in both modes. The static fallback is full-page-flow content; the animated mode pins via GSAP's wrapper, but the trigger element retains its computed height (which equals the static fallback's natural height plus the pin scroll budget). CLS = 0 verified by SC-002.
10. **No re-trigger on backward scroll**: ScrollTrigger's default `toggleActions` is `'play none none reverse'` — but with `scrub`, that behavior is replaced by direct progress mapping. Reverse scroll therefore scrubs backward smoothly (FR-005).

## Test obligations

| Test | File | Asserts |
|---|---|---|
| Pin start/end on desktop | `e2e/features-scroller-desktop.spec.ts` | Section pins when its top hits viewport top; unpins after `N × viewportHeight` of further scroll. |
| Forward + backward sweep | same | Scrolling fully through then back leaves the indicator on `1/N` and segment 0 fully visible. |
| Mobile static | `e2e/features-scroller-mobile.spec.ts` | At 375 px width, section never pins; all segments are visible by normal scroll. |
| Reduced-motion static | `e2e/features-scroller-reduced.spec.ts` | With `prefers-reduced-motion: reduce` emulation, `position: sticky`/pin behavior never engages; no GSAP DOM hooks present. |
| Keyboard focus static | `e2e/features-scroller-keyboard.spec.ts` | Tabbing into the section's first focusable descendant flips the section to static markup; pinned mode resumes only when focus leaves AND mouse interaction resumes. |
| RTL mirror | `e2e/features-scroller-rtl.spec.ts` | At `/ar`, copy slides in from the start side (right edge); axis mirrored. |
| GSAP not in initial bundle | `e2e/perf-bundle.spec.ts` | Page document HTML response references no chunk containing `gsap`; chunk only fetched after timeline activates. |

## Failure modes

- **GSAP fetch fails** (offline mid-session): `loadScrollEngine` rejects; component logs to `console.warn` (no user-facing toast) and falls back to static. The user sees the same content they would in reduced-motion mode.
- **Section unmounted mid-scroll** (e.g., locale switch re-renders the page): cleanup runs synchronously before the next render commits.
- **Window resize across breakpoint**: the motion-preference hook flips mode; `<FeaturesScroller>` cleanup runs and the static fallback is shown without releasing scroll lock incorrectly (FR-020).
