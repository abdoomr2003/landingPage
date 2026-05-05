# Phase 1 Data Model — Scroll-Pinned Animations

This feature does not introduce persisted state. The "data model" is the set of typed runtime values that drive the timeline and the motion-preference resolver.

---

## Segment

A single step of the pinned story. The ordered array of `Segment` is the single source of truth shared by the animated timeline and the static fallback.

```ts
type Portal = 'patient' | 'admin';

interface Segment {
  /** Stable identifier — used as React key and as the suffix of the i18n key path. */
  id: string;
  /** Zero-based ordering. Patient segments appear first, then admin segments. */
  order: number;
  /** Which app surface this screen belongs to. Drives no motion behavior — present for analytics, step-indicator labeling, and editorial review. */
  portal: Portal;
  /** Path of public image asset (already shipped in F001/F002 under /public/images/). */
  imageSrc: string;
  /** Intrinsic dimensions of the screen image — required by next/image and used by the phone-frame aspect-ratio container. */
  imageWidth: number;
  imageHeight: number;
  /** Dot-path under the i18n message tree resolving to { eyebrow, heading, description, imageAlt }. */
  i18nKey: string;
}
```

**Validation rules** (enforced by `tests/unit/timeline-config.test.ts`):

- `order` values are dense, zero-based, strictly increasing.
- `portal === 'patient'` for every segment with `order < firstAdminOrder`; `portal === 'admin'` thereafter. No interleaving (preserves the "one continuous story, patient → admin" UX guarantee).
- Every `i18nKey` resolves in BOTH `en` and `ar` message bundles.
- Every `imageSrc` exists under `web/public/`.
- `imageWidth / imageHeight` matches the aspect ratio enforced by `<PhoneFrame>` (≈ 9:19.5 for screen mocks; 4:3 or 16:10 for admin desktop mocks).

**Lifecycle**: Compile-time constant. No runtime mutation.

---

## StepIndicatorState

The on-screen step rail's view-model. Computed each animation frame by ScrollTrigger's `onUpdate`.

```ts
interface StepIndicatorState {
  /** 0-based index of the currently-most-active segment (the one with the highest progress weight). */
  activeIndex: number;
  /** Total count = segments.length. */
  total: number;
  /** Direction of the most recent change — drives subtle entry animation on the indicator dot. */
  direction: 'forward' | 'backward' | 'idle';
  /** 0..1 sub-progress within the active segment. Used by the indicator's "fill" stroke. */
  subProgress: number;
}
```

**Validation rules**:
- `0 <= activeIndex < total`.
- `0 <= subProgress <= 1`.

**Lifecycle**: Initialized to `{ activeIndex: 0, total: segments.length, direction: 'idle', subProgress: 0 }`. Replaced on every ScrollTrigger update; React state updates are batched/throttled to ≤ 60 Hz to avoid layout thrash (constitution Principle III).

---

## MotionPreference

The unified motion gate. Returned by the `useMotionPreference()` hook (see `contracts/motion-preference.md`).

```ts
type MotionMode = 'animated' | 'static';

interface MotionPreference {
  /** Effective mode. 'static' wins if any sub-signal forces it. */
  mode: MotionMode;
  /** Sub-signals (exposed for diagnostics and tests; not for general consumption). */
  signals: {
    reducedMotion: boolean;     // window.matchMedia('(prefers-reduced-motion: reduce)').matches
    belowBreakpoint: boolean;   // window.innerWidth <= 768
    keyboardFocusInside: boolean; // any focusable descendant of the timeline region currently has focus
    forcedColors: boolean;      // window.matchMedia('(forced-colors: active)').matches (R7 deferred — currently always false)
  };
}
```

**State transitions**:

```
animated --[any signal flips true]--> static
static  --[ALL signals are false]--> animated
```

Transitions trigger:
- `animated → static`: kill any active ScrollTrigger instance, remove `<link rel=preload>` injections, re-render `<FeaturesScrollerStatic>`.
- `static → animated`: dynamic-import the GSAP gateway (idempotent — cached after first load), create the ScrollTrigger, eagerly preload remaining segment images.

The combination "page already scrolled into the section when transition fires" is handled by ScrollTrigger's built-in `refresh()` call after creation — it computes initial progress from current scroll offset (FR — "page already scrolled past the section on load" edge case).

**Validation rules**:
- SSR returns `{ mode: 'static', signals: { all: false } }`. Avoids hydration mismatch.
- After hydration, the hook re-evaluates within the first effect tick.

---

## TimelineHandle

The internal handle returned by the GSAP factory inside `<FeaturesScroller>`. Not exported; documented here for code-review traceability.

```ts
interface TimelineHandle {
  scrollTrigger: ScrollTrigger;     // the pinning instance
  timeline: gsap.core.Timeline;     // the master timeline
  destroy(): void;                  // kills both, removes preload links, unhooks listeners
}
```

`destroy()` is called from the `useEffect` cleanup whenever:
- the component unmounts,
- `MotionPreference.mode` flips to `'static'`,
- the locale changes (timeline is rebuilt with new RTL sign — FR-017).
