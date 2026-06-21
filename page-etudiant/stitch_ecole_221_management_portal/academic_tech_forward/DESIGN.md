---
name: Academic Tech Forward
colors:
  surface: '#fff8f7'
  surface-dim: '#f4d2cf'
  surface-bright: '#fff8f7'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#fff0ee'
  surface-container: '#ffe9e6'
  surface-container-high: '#ffe2de'
  surface-container-highest: '#fddbd7'
  on-surface: '#291715'
  on-surface-variant: '#5d3f3c'
  inverse-surface: '#402b29'
  inverse-on-surface: '#ffedea'
  outline: '#926f6b'
  outline-variant: '#e7bdb8'
  surface-tint: '#c00014'
  primary: '#ba0013'
  on-primary: '#ffffff'
  primary-container: '#e31e24'
  on-primary-container: '#fffafa'
  inverse-primary: '#ffb4ab'
  secondary: '#5d5e61'
  on-secondary: '#ffffff'
  secondary-container: '#e2e2e5'
  on-secondary-container: '#636467'
  tertiary: '#595c5d'
  on-tertiary: '#ffffff'
  tertiary-container: '#727475'
  on-tertiary-container: '#fafbfc'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdad6'
  primary-fixed-dim: '#ffb4ab'
  on-primary-fixed: '#410002'
  on-primary-fixed-variant: '#93000d'
  secondary-fixed: '#e2e2e5'
  secondary-fixed-dim: '#c6c6c9'
  on-secondary-fixed: '#1a1c1e'
  on-secondary-fixed-variant: '#454749'
  tertiary-fixed: '#e1e3e4'
  tertiary-fixed-dim: '#c5c7c8'
  on-tertiary-fixed: '#191c1d'
  on-tertiary-fixed-variant: '#454748'
  background: '#fff8f7'
  on-background: '#291715'
  surface-variant: '#fddbd7'
  brand-red-deep: '#B3181C'
  brand-red-light: '#FFEBEC'
  neutral-gray-600: '#4A4D50'
  neutral-gray-200: '#E9ECEF'
  success-green: '#28A745'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '700'
    lineHeight: 32px
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.05em
  slogan-accent:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '800'
    lineHeight: 20px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base-unit: 4px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 32px
  max-width: 1280px
---

## Brand & Style

This design system establishes a high-performance, institutional identity for a leading professional school. It bridges the gap between traditional academic prestige and the rapid, "futureisnow" pace of modern technology. The system is engineered to support a management platform (SaaS) where information density is high, requiring absolute clarity and functional elegance.

The visual style is **Corporate / Modern** with a lean toward **Minimalism**. It utilizes expansive white space, a disciplined color palette derived from the brand's heritage, and a systematic approach to components that feels both reliable and cutting-edge. The emotional goal is to evoke confidence, technical mastery, and institutional stability.

## Colors

The palette is anchored by **Primary Red (#E31E24)**, a color that demands attention and signifies energy and passion. This is balanced by a deep **Dark Gray** for primary text and structural elements, ensuring high legibility and a sophisticated "SaaS" feel. 

**White** serves as the essential canvas, providing the "breathing room" required for complex management interfaces. **Tertiary light grays** are used for surface containment, creating subtle distinctions between sidebars, dashboards, and content areas without relying on heavy borders.

## Typography

The system utilizes **Hanken Grotesk** for headlines and display text to provide a sharp, contemporary edge that aligns with the tech-oriented mission. **Inter** is the workhorse for body copy and UI labels, chosen for its exceptional legibility in data-rich environments.

The hierarchy is strict. Section titles (H2) are consistently bold and should be set in sentence case to maintain a modern tone, while labels and slogans like "#futureisnow" may utilize uppercase and increased letter-spacing to act as visual anchors.

## Layout & Spacing

The design system employs a **12-column fixed-width grid** for desktop, centered within the viewport. For mobile, the layout transitions to a single-column fluid model with 16px side margins.

A **4px baseline grid** governs all spatial relationships. 
- **Large Sections:** 64px–80px vertical padding to separate major content blocks.
- **Component Internals:** 12px–16px padding for cards and input fields.
- **Data Tables:** Tight 8px–12px vertical cell padding to maximize information density in the management portal.

## Elevation & Depth

To maintain a "clean and modern" aesthetic, the system avoids heavy shadows. Instead, it uses **Tonal Layers** and **Low-contrast Outlines**.

- **Surface 0 (Background):** Pure white or Tertiary Light Gray.
- **Surface 1 (Cards/Containers):** Pure white with a 1px border (#E9ECEF).
- **Surface 2 (Active/Hover):** A very soft, diffused ambient shadow (0px 4px 12px rgba(0,0,0,0.05)) is used only for interactive elements like cards or modals to indicate they are "lifted" from the page.
- **Interactive Depth:** Buttons use a solid flat color change or a subtle inset shadow to denote a "pressed" state, emphasizing a tactile, functional feel.

## Shapes

The design system uses a **Soft (0.25rem)** roundedness approach. This subtle rounding softens the institutional "hardness" without appearing overly playful or consumer-grade. It strikes a balance between the precision of software engineering and the approachability of an educational environment. Large components like modals or hero images may scale up to `rounded-lg` (0.5rem) to create a focal point.

## Components

### Buttons
Primary buttons are solid **Brand Red (#E31E24)** with white text. Secondary buttons use a transparent background with a 1px Dark Gray border. Action buttons in the SaaS dashboard should be medium-sized (40px height) with `Inter-SemiBold`.

### Input Fields
Inputs are outlined with a light gray border (#E9ECEF). Upon focus, the border shifts to Brand Red. Labels are always positioned above the field using `label-md` for maximum clarity in forms.

### Cards (The "Program Card")
Cards are the primary vessel for information. They feature a 1px border, 16px of internal padding, and a clear hierarchy: an icon/image at the top, followed by a H3 title, body description, and a text-link CTA ("[ Voir Plus ]") in Brand Red.

### Chips & Status Indicators
Used heavily in the management platform for "Admission Status" or "Course Type." These are small, pill-shaped elements with low-saturation backgrounds (e.g., brand-red-light) and dark text to ensure they don't distract from primary actions.

### Data Tables
Tables are clean with no vertical borders. Horizontal dividers are 1px light gray. Headers are set in `label-md` with 50% opacity to distinguish them from the actual data.