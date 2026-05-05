---
name: Tabibi Design System
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#424754'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#727785'
  outline-variant: '#c2c6d6'
  surface-tint: '#005ac2'
  primary: '#0058be'
  on-primary: '#ffffff'
  primary-container: '#2170e4'
  on-primary-container: '#fefcff'
  inverse-primary: '#adc6ff'
  secondary: '#006c49'
  on-secondary: '#ffffff'
  secondary-container: '#6cf8bb'
  on-secondary-container: '#00714d'
  tertiary: '#545c72'
  on-tertiary: '#ffffff'
  tertiary-container: '#6c748b'
  on-tertiary-container: '#fefcff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d8e2ff'
  primary-fixed-dim: '#adc6ff'
  on-primary-fixed: '#001a42'
  on-primary-fixed-variant: '#004395'
  secondary-fixed: '#6ffbbe'
  secondary-fixed-dim: '#4edea3'
  on-secondary-fixed: '#002113'
  on-secondary-fixed-variant: '#005236'
  tertiary-fixed: '#dae2fd'
  tertiary-fixed-dim: '#bec6e0'
  on-tertiary-fixed: '#131b2e'
  on-tertiary-fixed-variant: '#3f465c'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display:
    fontFamily: Manrope
    fontSize: 48px
    fontWeight: '800'
    lineHeight: '1.1'
    letterSpacing: -0.02em
  h1:
    fontFamily: Manrope
    fontSize: 36px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: -0.01em
  h2:
    fontFamily: Manrope
    fontSize: 30px
    fontWeight: '700'
    lineHeight: '1.3'
  h3:
    fontFamily: Manrope
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.4'
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: '1.6'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  body-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
  label-bold:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: '1.2'
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  base: 8px
  xs: 4px
  sm: 12px
  md: 24px
  lg: 48px
  xl: 80px
  gutter: 24px
  margin: 32px
  max_width: 1280px
---

## Brand & Style

The brand personality for this design system is centered on **Digital Wellness and Clinical Precision**. It aims to evoke a sense of immediate calm, professional reliability, and technological sophistication. The target audience includes both patients seeking streamlined care and healthcare providers requiring efficient, high-utility tools.

The visual style follows a **Modern Corporate Minimalism** approach. By leveraging expansive whitespace and a refined "Medical-Tech" aesthetic, the interface reduces cognitive load—a critical factor in healthcare environments. The UI utilizes high-contrast navy sections to anchor information and establish authority, while the lighter core remains airy and approachable. This design system prioritizes legibility and structural clarity above all else to ensure accessibility for users under varying levels of stress.

## Colors

The palette is anchored by **Vivid Blue (#3B82F6)**, representing modern medicine and digital intelligence. This primary color is used for key actions and navigational markers. The **Accent Green (#10B981)** is reserved for success states, health progress indicators, and "Trust Points" (like verified doctor badges), reinforcing a sense of vitality and positive outcomes.

To provide depth and professional weight, **Deep Navy (#0F172A)** serves as the tertiary color, primarily used for global navigation, footers, or high-contrast hero sections where a sense of prestige is required. Neutrals are kept cool-toned to maintain the clinical atmosphere, using light grays to define boundaries without adding visual noise.

## Typography

This design system utilizes a dual-font strategy to balance character with utility. **Manrope** is used for headlines to provide a modern, geometric, and friendly tone that feels uniquely medical-tech. High-level headlines use bold weights and tight letter-spacing to create a commanding hierarchy.

For all functional UI elements, data tables, and long-form medical text, **Inter** is employed. Inter's exceptional legibility and neutral character make it the ideal choice for patient records and complex scheduling interfaces. A 1.5x line-height is standard for body text to ensure maximum readability for users of all ages.

## Layout & Spacing

The layout philosophy follows a **Fixed-Fluid Hybrid Grid**. Content is housed within a 12-column grid with a maximum width of 1280px to prevent excessive line lengths on ultra-wide monitors, while margins remain fluid on smaller viewports. 

The spacing rhythm is built on an **8px linear scale**. This ensures mathematical harmony between all elements. Large-scale whitespace (48px+) is used between distinct sections to provide "breathing room," which is vital in preventing the interface from feeling clinical in a sterile or overwhelming way. Elements should be grouped using logical proximity; for example, input fields and their labels use a "Small" (12px) spacing, while separate card modules use "Medium" (24px).

## Elevation & Depth

To maintain the professional and trustworthy feel, this design system avoids heavy, dark shadows. Instead, it utilizes **Ambient Tonal Depth**. 

1.  **Surface Tiers:** Backgrounds are `#F8FAFC`, while primary content cards are pure `#FFFFFF`. This creates a subtle natural lift.
2.  **Soft Shadows:** When elevation is required (e.g., for hovering over a doctor's profile card), a multi-layered, low-opacity shadow is used: `0px 10px 15px -3px rgba(15, 23, 42, 0.05)`. 
3.  **Contrast Inversion:** For critical dashboard sidebars or call-to-action sections, depth is achieved by switching the surface to the Navy palette (`#0F172A`), effectively "pushing" the content to a different functional plane without needing shadows.

## Shapes

The shape language is defined as **Rounded (Level 2)**. This specific radius (0.5rem / 8px) is chosen to soften the "sharp" nature of medical data and technology, making the platform feel more human-centric and approachable.

- **Standard Components:** Buttons, input fields, and small tags use an 8px radius.
- **Containers:** Content cards and modals use a "Large" radius (1rem / 16px) to clearly define content boundaries.
- **Interactive States:** When a button or card is active or focused, the shape remains consistent, but is reinforced by a 2px primary blue stroke to indicate focus without altering the geometry.

## Components

### Buttons
Buttons feature a solid fill for primary actions and a "Ghost" style with a 1px border for secondary actions. The **Stethoscope icon** may be used as a leading icon in specialized medical action buttons. All buttons have a height of 48px for touch-friendly accessibility.

### Cards
Cards are the primary container for information. They must feature a white background, the Level 2 roundedness, and the ambient shadow described in the Elevation section. Padding within cards is strictly set to 24px.

### Inputs
Form fields use a light gray stroke (`#E2E8F0`) that transitions to the Primary Blue on focus. Labels are always positioned above the field in **Label-Bold** typography to ensure they are never obscured during entry.

### Chips & Status Badges
Used for categorizing specialties or appointment status. These use a "Pill" shape (fully rounded) and a soft tinted background (e.g., 10% opacity of the status color) with high-contrast text.

### Provider Cards
A specialized component featuring a circular avatar, the primary name in Manrope H3, and a "Verified" accent green checkmark. This component is designed to quickly build trust between the patient and the professional.