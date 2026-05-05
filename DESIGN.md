# Design

## Theme
Light-first with high-contrast dark accents.
- **Physical Scene**: A patient in a well-lit room or on the go, seeking professional medical reassurance. The interface should feel like a "calm, open lobby"—bright, clean, and authoritative.
- **Surface Strategy**: Primarily soft white/slate backgrounds for the patient journey, transitioning to a deep navy (#0F172A) for the final conversion blocks to signal professional authority and match the admin dashboard.

## Color Palette
- **Primary (Committed)**: `#3B82F6` (Brand Blue). Used for CTAs, active states, and strategic accents.
- **Neutrals**:
  - Background: `#FFFFFF` (Base), `#F8FAFC` (Soft Tint).
  - Text: `#1E293B` (Heading), `#475569` (Body).
- **Accents**:
  - Dark: `#0F172A` (Navy). Used for footer and high-contrast sections.
  - Success: `#10B981` (Green). Used strictly for confirmation/status.
- **Strategy**: Blue is the clear identity, but high-chroma extremes are avoided to maintain medical professionalism. Neutrals are tinted with a hint of blue (chroma 0.005–0.01) to avoid "dead" grays.

## Typography
- **Primary Stack**: Geometric Sans-serif (Inter / System Sans).
- **Arabic Pairing**: Naskh-style Geometric (IBM Plex Arabic / Noto Sans Arabic).
- **Scale**: Major Third (1.25).
- **Principles**: Headlines are bold and command attention; body copy is capped at 70ch for readability.

## Motion
- **Energy**: Calm & Subtle. Reassuring and steady.
- **Implementation**:
  - Fade-ins on scroll (opacity + 5px translate Y).
  - Ease-out-expo curves for all transitions.
  - No bouncing or elastic motion.
  - Sequential reveal for "How It Works" steps to guide focus.

## Layout & Density
- **Density**: Spacious (Editorial).
- **Rhythm**: Large vertical padding (80–120px). Single-focus viewports.
- **RTL Ready**: Logical properties (`padding-inline`, `margin-inline`) used to ensure seamless Arabic switching.

## Key Components
- **Hero Hook**: High-fidelity mobile app mockup in a tilted frame (iPhone/Android) with grounded soft shadows.
- **Doctor Cards**: Clean, trust-forward cards with star ratings and clear CTAs.
- **Action Blocks**: Large, tappable buttons with high contrast compliant with WCAG AA.
