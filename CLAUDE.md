<!-- SPECKIT START -->
Active feature: `003-scroll-animations`
Plan: `specs/003-scroll-animations/plan.md`
Constitution: `.specify/memory/constitution.md` (v1.0.0)

Read the plan above for tech stack (Next.js 15 App Router, TypeScript strict, Tailwind,
shadcn/ui, next-intl en+ar; framer-motion already installed for hero parallax / nav blur /
doctor stagger; GSAP 3.13 + ScrollTrigger added in F003 via lazy `next/dynamic` gateway,
MUST NOT enter the initial JS bundle), project structure (`landingPage/web/`), and shell
commands. The plan's Constitution Check confirms all gates pass — do not relax them
without an amendment.

Key F003 invariants: pure scrub (no snap), 1 viewport-height per segment (FR-021),
patient segments ordered before admin segments in one continuous pin, RTL sign-flip on
horizontal translates, motion gate is the *union* of `prefers-reduced-motion` ∨ ≤768 px ∨
keyboard `:focus-visible` inside the timeline region — any one forces the static fallback
which reuses the existing F002 `<FeatureBlock>` components in DOM order.
<!-- SPECKIT END -->
