# Feature Specification: Scroll-Pinned Animations

**Feature Branch**: `003-scroll-animations`
**Created**: 2026-05-05
**Status**: Draft
**Input**: User description: "003-scroll-animations from PLAN.md — replace the static features stack from Feature 002 with an Apple-style scroll-pinned experience that morphs through patient and admin app screens in one continuous pinned section, plus tasteful supporting motion (hero parallax, doctor-card stagger, nav blur on scroll). Honors reduced-motion, mobile fallbacks, RTL mirroring, and the project performance budget."

## Clarifications

### Session 2026-05-05

- Q: Should the pinned timeline snap to the nearest segment when the user stops scrolling, or scrub purely 1:1 with scroll position? → A: Pure scrub — timeline progress maps 1:1 to scroll position, no snapping. Users can rest mid-crossfade.
- Q: How much vertical scroll distance corresponds to one timeline segment? → A: Standard cadence — approximately one viewport height of scroll per segment (total pinned distance ≈ N × viewport height, where N is the segment count).
- Q: How do keyboard and assistive-technology users reach the timeline's content? → A: Static-stack on focus — the pinned timeline is a sighted-pointer enhancement only; whenever a focusable element inside the timeline region receives keyboard focus (in addition to the existing reduced-motion and mobile triggers) the section MUST render the Feature-002 static stack with all segment content in DOM order.

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Pinned features timeline that morphs through the product (Priority: P1)

As a prospective Tabibi user (patient *or* clinic admin) browsing the landing page on a desktop or laptop, when I reach the Features section I want the page to "lock in" and walk me through each app screen one by one as I keep scrolling, so I can absorb the product's value at my own pace without losing my place. The same pinned timeline carries me from patient screens straight into admin screens, telling one continuous product story.

**Why this priority**: This is the headline interaction of the entire landing page — it is the differentiator that earns Tabibi the "Apple-grade craft" perception called out in `PRODUCT.md` and is the reason Feature 003 exists. Every other motion in this feature is supporting polish.

**Independent Test**: On a desktop viewport at `/en`, scroll into the Features section. The section pins to the viewport, the app-screen mockup crossfades to the next screen, the side copy slides out and the next slides in, and a step indicator advances. Continuing to scroll moves through every patient screen, then every admin screen, in one unbroken pinned segment, then unpins and releases the page to the next section. The same flow works at `/ar` with translation axes mirrored.

**Acceptance Scenarios**:

1. **Given** a user on a desktop viewport (≥ 1024 px) at `/en`, **When** they scroll until the Features section reaches the top of the viewport, **Then** the section pins, the timeline scrubs in lockstep with scroll, and segments advance one app screen at a time.
2. **Given** the user has scrolled through the final patient segment, **When** they continue scrolling, **Then** the timeline transitions into the admin segments without unpinning, and the step indicator continues counting through the combined sequence.
3. **Given** the user reaches the final segment, **When** they scroll past its end, **Then** the section unpins and the next page section flows normally beneath it.
4. **Given** the user is at `/ar` (RTL), **When** the timeline plays, **Then** every horizontal translation animates along the mirrored axis (text that slides in from the start in LTR slides in from the start in RTL, i.e. from the right).
5. **Given** the user scrolls back upward through the pinned section, **When** they reverse, **Then** the timeline scrubs backward smoothly through prior segments without flicker or re-trigger.

---

### User Story 2 — Reduced-motion and mobile fallback (Priority: P1)

As a visitor who has set `prefers-reduced-motion: reduce`, who is on a mobile device, or whose browser/hardware cannot animate smoothly, I want the Features section to remain fully readable and navigable without any scroll-hijack, so I can still understand every product screen without motion sickness, frustration, or being trapped on the page.

**Why this priority**: Constitution Principle II makes inclusive motion non-negotiable; without this story we cannot ship. It is also the only behavior available to mobile users, who are the largest visitor segment.

**Independent Test**: Set the OS-level reduced-motion preference to "reduce" (or shrink the viewport to ≤ 768 px), reload `/en`, and scroll. The Features section must NOT pin. It must render as the static vertical stack delivered in Feature 002 — every screen still visible, every copy block still readable, scroll behavior is normal browser scroll. No timeline, no scrub, no scroll-jacking.

**Acceptance Scenarios**:

1. **Given** the user has `prefers-reduced-motion: reduce`, **When** they scroll into the Features section, **Then** the section does NOT pin and renders as the Feature 002 static stack with full content visible.
2. **Given** the user is on a mobile viewport (≤ 768 px), **When** they scroll through the Features section, **Then** the section does NOT pin and renders as the Feature 002 static stack.
3. **Given** the page first loads with reduced-motion enabled, **When** scripts initialize, **Then** the heavy animation library is not invoked on the timeline (it may still be lazy-loaded but must not bind any pinning behavior to the section).

---

### User Story 3 — Supporting page motion polish (Priority: P2)

As a visitor on a desktop, I want the rest of the page to feel "alive but not noisy": the hero phone mockup drifts subtly as I begin scrolling, doctor cards rise into view in a staggered sequence, and the navigation bar gains a soft frosted background once I leave the hero. These are small touches that reinforce craft without competing with the headline scroll-pinned story.

**Why this priority**: Polish; the page is shippable without this story but it materially raises perceived quality. None of these animations may regress the headline pinned timeline or the performance budget.

**Independent Test**: On a desktop viewport at `/en`, scroll from the very top: the hero phone mockup translates a small amount in response to scroll position (parallax), the navigation bar background gains a translucent/blurred fill once the hero is past the top edge, and as the doctor-cards section enters view the cards fade up in sequence rather than appearing all at once.

**Acceptance Scenarios**:

1. **Given** the user is at the top of the page on a desktop viewport, **When** they begin scrolling, **Then** the hero phone mockup drifts vertically at a slightly different rate than the surrounding content (parallax) without exceeding a small displacement that would clip its frame.
2. **Given** the user scrolls past the hero, **When** the navigation crosses the hero boundary, **Then** the navigation acquires a translucent/blurred background and a subtle bottom border; scrolling back to the top reverses this state.
3. **Given** the user scrolls until the doctor-cards section enters the viewport, **When** the cards become visible, **Then** they rise into place in a short staggered sequence (not all at once), and once revealed they remain stable.
4. **Given** the user has `prefers-reduced-motion: reduce`, **When** they scroll, **Then** none of these supporting motions play (parallax disabled, nav state may swap instantly with no transition, doctor cards appear immediately without stagger).

---

### Edge Cases

- **Resizing across the breakpoint while pinned**: User resizes from 1024 → 700 px (or vice versa) while the Features section is pinned. The timeline must release any pin, recompute its enabled state, and resume normal scroll without leaving the user trapped at an arbitrary scroll offset.
- **Tab returned after long inactivity**: User pins the section, switches tabs for 10 minutes, returns. The timeline should resume at the correct scroll-driven progress without ghost frames, dropped images, or jumping ahead.
- **Slow network on first paint**: The first one or two app-screen images must be visible immediately when the section pins; later screens may stream in. The user must never see an empty phone frame mid-segment — placeholder or already-loaded screen must persist until the next is decoded.
- **Keyboard-only or screen-reader user**: A user navigating without scrolling (Tab key, screen reader rotor) must still be able to reach every piece of content the timeline reveals. The pinned timeline cannot be the only path to that content.
- **Locale switch mid-page**: User at `/en` deep into the pinned section switches to `/ar`. After locale swap, the timeline must reinitialize with mirrored translation axes — no stale LTR transforms left applied.
- **Browser print or "Reader mode"**: The static fallback content (Feature 002 stack) must be what is captured, not an empty pinned shell.
- **`forced-colors: active` (Windows High Contrast)**: Crossfades and translucent overlays must remain readable; if necessary, motion may degrade gracefully without breaking layout.
- **Page already scrolled past the section on load** (e.g., back-button restore, deep link with hash): The timeline must initialize to its end state without playing through; subsequent upward scroll scrubs backward correctly.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The Features section MUST pin to the viewport on desktop viewports and progress through one segment per app screen as the user scrolls, then unpin and release the page once the final segment ends. Timeline progress MUST map 1:1 to scroll position (pure scrub) — no snapping to segment boundaries on scroll-stop; users may rest at any intermediate progress value.
- **FR-002**: The pinned timeline MUST cover both patient app screens and admin/clinic app screens within a single uninterrupted pin — the user does not unpin between the patient story and the admin story.
- **FR-003**: Each segment MUST visually crossfade the active app-screen image to the next while sliding the accompanying side copy out and the next side copy in.
- **FR-004**: A step indicator MUST be visible during the pinned timeline, showing the current segment index and the total segment count, and MUST update in lockstep with timeline progress in both scroll directions.
- **FR-005**: Scroll progression MUST be reversible — scrolling upward MUST scrub the timeline backward smoothly without re-triggering or flicker.
- **FR-006**: The system MUST disable the pinned timeline (and present the Feature 002 static stack instead) when the viewport width is at or below the mobile breakpoint defined by the design system.
- **FR-007**: The system MUST disable the pinned timeline (and present the Feature 002 static stack instead) when the user's environment reports `prefers-reduced-motion: reduce`.
- **FR-008**: When the timeline is disabled, the static fallback MUST contain every piece of content (every app-screen image and every copy block) that the timeline would have shown — no content is gated behind the animation.
- **FR-009**: Horizontal translation animations MUST mirror their direction when the page direction is RTL (`<html dir="rtl">`), so motion reads naturally in Arabic.
- **FR-010**: The first two app-screen images of the timeline MUST be loaded eagerly enough to be visible immediately when the section pins; remaining screens MAY load progressively but MUST be ready before their segment becomes active.
- **FR-011**: The heavy scroll-animation engine MUST NOT contribute to the initial JavaScript payload that the browser parses before the page is interactive.
- **FR-012**: On the hero section, the phone mockup MUST exhibit a subtle scroll-linked parallax on desktop viewports.
- **FR-013**: The navigation bar MUST gain a translucent/blurred background state once the user scrolls past the hero, and MUST revert when scrolled back to the top.
- **FR-014**: The doctor-cards section MUST reveal its cards in a staggered fade-up sequence the first time the section enters the viewport.
- **FR-015**: All supporting motions in FR-012, FR-013, and FR-014 MUST be suppressed when `prefers-reduced-motion: reduce` is active; the corresponding final visual state MUST still be reachable (e.g., nav still becomes opaque on scroll, just without a transition).
- **FR-016**: Keyboard and assistive-technology users MUST be able to reach every piece of content the timeline reveals without depending on scroll-jacked motion. Specifically, the pinned timeline MUST be treated as a sighted-pointer enhancement only: whenever any focusable element inside the timeline region receives keyboard focus, the section MUST switch to the Feature-002 static stack (joining `prefers-reduced-motion` and the mobile breakpoint as triggers for the static fallback), with every segment's content present in DOM order so it is reachable by Tab navigation and screen-reader rotor.
- **FR-017**: Switching locale (en ↔ ar) on a page that uses the timeline MUST result in correct mirrored or non-mirrored translation axes after the switch — no stale transforms.
- **FR-018**: The page MUST exhibit zero cumulative layout shift caused by any motion introduced in this feature.
- **FR-019**: When the timeline is active, the user MUST always see either the previously-active app screen or the next app screen — never an empty phone frame placeholder mid-segment.
- **FR-020**: When a viewport resize crosses the mobile breakpoint while the section is pinned, the system MUST release any active pin and re-enter the appropriate mode (timeline vs. static fallback) without leaving the user stranded mid-scroll.
- **FR-021**: The pinned section's total scroll budget MUST be approximately one viewport height per segment (so a timeline of N segments consumes ≈ N × viewport heights of scroll between pin-start and pin-end). This budget MAY vary by ±15% to accommodate per-segment readability, but MUST NOT collapse to less than 0.7 viewport heights per segment nor exceed 1.5 viewport heights per segment.

### Key Entities

- **Timeline Segment**: One step of the pinned story. Holds a reference to one app-screen image, one copy block (eyebrow + heading + supporting text), an order index, and a portal tag (patient or admin). The ordered sequence of segments — patient segments followed by admin segments — drives the master timeline.
- **Step Indicator State**: Current segment index, total segment count, and direction of last motion. Drives the on-screen rail.
- **Motion Preference**: Combined signal of (a) viewport width vs. mobile breakpoint, (b) `prefers-reduced-motion`, and (c) presence of keyboard focus inside the timeline region. Any one of these signals being "off-pointer" forces the static fallback to render in place of the pinned timeline.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: On a mid-range laptop (4× CPU throttle in DevTools) the pinned timeline scrubs at ≥ 50 frames per second while the user drags through it from start to end.
- **SC-002**: Cumulative Layout Shift on the full landing page remains 0.00 with the timeline active.
- **SC-003**: Lighthouse Performance score on the full landing page (with all Feature 003 motion enabled) remains ≥ 90 on a simulated mid-tier mobile + 4G run.
- **SC-004**: Largest Contentful Paint on the full landing page does not regress by more than 5% versus the Feature 002 baseline measured on the same hardware/network profile.
- **SC-005**: The heavy scroll-animation engine is absent from the initial JavaScript bundle measured at the document's first interactive paint, verifiable via a bundle-composition report.
- **SC-006**: On a desktop viewport, 100% of timeline segments are reachable by scrolling forward and backward in either locale (`en`, `ar`) with no segment skipped.
- **SC-007**: With `prefers-reduced-motion: reduce` enabled, an automated accessibility check confirms the Features section is not pinned, all timeline content is statically rendered, and zero serious or critical issues are reported.
- **SC-008**: At the mobile breakpoint (≤ 768 px), the page never traps the user in a pinned section — every section can be scrolled past with a single continuous gesture in both locales.
- **SC-009**: A first-time visitor who sets out to "see all the app screens" can do so in ≤ 30 seconds of natural scrolling on desktop, and ≤ 20 seconds of swiping on mobile (since mobile shows them stacked).

## Assumptions

- The static stack of every app screen (patient + admin) plus its copy is delivered by Feature 002 and serves as the reduced-motion / mobile fallback. Feature 003 does not redesign that stack — it overlays a pinned timeline on top of it for desktop motion-on users.
- The Features section combines patient and admin screens; the count of segments equals the count of screens already shipped in Feature 002. Section ordering and copy come from Feature 002 — Feature 003 does not author new copy.
- "Mobile breakpoint" means the project's existing mobile breakpoint (≤ 768 px) defined in the Tabibi Design System; this feature does not introduce a new breakpoint.
- `prefers-reduced-motion: reduce` is the single authoritative signal for "no motion." The page does not expose a separate in-page toggle in this feature.
- The hero parallax, nav blur, and doctor-card stagger animate the existing Feature 002 components — no new sections are introduced by Feature 003.
- The performance budget from the constitution applies to the full landing page in its final post-Feature-003 state, not just to this feature in isolation.
- Cross-browser support targets the latest two stable versions of Chrome, Safari, Firefox, and Edge — older browsers receive the static fallback gracefully.
- "App screen" images are the assets already present in `landingPage/images/` that Feature 002 references; Feature 003 does not introduce new imagery.

## Dependencies

- Feature 002 (`002-static-sections`) MUST be merged green before Feature 003 may begin (per Constitution Principle V — phased delivery).
- The reduced-motion guard introduced in Feature 001 (FR-014) MUST remain in place; Feature 003 builds on it rather than replacing it.
