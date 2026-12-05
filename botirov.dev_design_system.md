---
name: "BOTIROV.DEV — Obsidian Glass & 3D"
description: "macOS Tahoe-inspired dark glassmorphism paired with futuristic 3D depth, neon purple and electric blue accents for Abdurasul Botirov's developer portfolio."
---

## Overview

BOTIROV.DEV is a futuristic, high-craft personal developer portfolio for **Abdurasul Botirov** (`ABDURASUL BOTIROV — DEVELOPER`). The visual language fuses **macOS Tahoe-style translucent glassmorphism** with **cinematic 3D spatial depth**, calibrated for a dark-first digital product aesthetic.

- **Audience:** Tech founders, product teams, agency leads, and clients seeking modern web development, UI/UX engineering, Telegram bot automation, and digital office solutions.
- **Personality:** Confident, precise, forward-looking, and trustworthy—never loud, cluttered, or generic.
- **Bilingual Identity:** Supports **Uzbek (Latin)** as the default language and **English** as the secondary language, with consistent typographic hierarchy across both locales.

## Colors

The palette anchors on Midnight Black (`#080A12`) and Deep Navy (`#10152A`) atmospheric surfaces, illuminated by Neon Purple (`#8B5CF6`) and Electric Blue (`#3B82F6`) accents, with crisp White (`#FFFFFF`) primary ink and Light Gray (`#A1A1AA`) secondary ink.

- **Brand Accents:** `neon-purple` (`#8B5CF6`) and `electric-blue` (`#3B82F6`) drive glows, borders, active indicators, and interactive highlights.
- **Interactive Actions:** `primary` (`#6D3BD7`) and `secondary` (`#005AC2`) provide WCAG AA-compliant filled button surfaces with `#FFFFFF` foreground text.
- **Surfaces:** `midnight-black` (`#080A12`) forms the base canvas; `deep-navy` (`#10152A`) and `surface-container-high` (`#151A30`) form layered glass panels.

```yaml
colors:
  midnight-black: "#080A12"
  deep-navy: "#10152A"
  neon-purple: "#8B5CF6"
  electric-blue: "#3B82F6"
  white: "#FFFFFF"
  light-gray: "#A1A1AA"
  primary: "#6D3BD7"
  on-primary: "#FFFFFF"
  primary-container: "#3C0091"
  on-primary-container: "#E9DDFF"
  secondary: "#005AC2"
  on-secondary: "#FFFFFF"
  secondary-container: "#002E6A"
  on-secondary-container: "#D8E2FF"
  surface: "#080A12"
  on-surface: "#FFFFFF"
  surface-container-low: "#0C101E"
  surface-container: "#10152A"
  surface-container-high: "#151A30"
  surface-container-highest: "#2A2F46"
  on-surface-variant: "#A1A1AA"
  outline: "#41465D"
  outline-variant: "#2A2F46"
  success: "#10B981"
  on-success: "#052E1F"
  error: "#FF5449"
  on-error: "#2A2A2A"
```

## Typography

A technical-futuristic three-font system: **Hubot Sans** for architectural headlines and hero display type, **Commissioner** for clean, legible Uzbek & English body copy, and **Reddit Mono** for technical tags, metrics, and code-inspired labels.

```yaml
typography:
  display-lg:
    fontFamily: "Hubot Sans"
    fontSize: 64px
    fontWeight: 700
    lineHeight: 70px
    letterSpacing: -1.5px
  display-lg-mobile:
    fontFamily: "Hubot Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.75px
  display-md:
    fontFamily: "Hubot Sans"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 50px
    letterSpacing: -1px
  display-md-mobile:
    fontFamily: "Hubot Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Hubot Sans"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Hubot Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Hubot Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Hubot Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Commissioner"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Commissioner"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Commissioner"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Commissioner"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Commissioner"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.2px
  label-md:
    fontFamily: "Reddit Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.5px
  label-sm:
    fontFamily: "Reddit Mono"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.6px
```

## Layout & Spacing

A **Fixed-Max-Width Grid** (`1280px` max container) on desktop and laptop, collapsing to a **Fluid Grid** on tablet (`768px`) and mobile (`390px`). Built on an 8px base rhythm with 4px micro-steps.

- **Desktop (1280px+):** 12-column grid, 24px gutters, 48px horizontal page padding, 96px vertical section rhythm.
- **Tablet (768px):** 8-column grid, 20px gutters, 32px horizontal page padding.
- **Mobile (390px):** 4-column fluid grid, 16px gutters, 20px horizontal page padding, touch-friendly 44px+ tap targets.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 96px
  page-margin: 24px
```

## Elevation & Depth

Depth is achieved through **macOS Tahoe-style layered glassmorphism** and **cinematic ambient lighting**:

- **Translucent Glass Panels:** `bg-surface-container/60` with `backdrop-blur-xl`, crisp `1px` specular top/left hairline borders (`border-white/10`), and subtle inner highlights.
- **Ambient Lighting:** Soft, diffused radial glows in `neon-purple` and `electric-blue` behind focal 3D elements and active cards—never harsh neon outlines.
- **3D Spatial Layering:** Interactive Three.js / WebGL geometric forms sit on a lower `z-index` plane behind foreground glass panels, creating parallax separation.

## Shapes

Smooth, precision-machined corners inspired by macOS Tahoe windows and floating docks:

- **Buttons & Inputs:** `md` (`12px`) or `full` (`9999px`) for pill navigation/language switches.
- **Glass Cards & Project Showcases:** `xl` (`24px`) outer radius, with `lg` (`16px`) nested media frames.
- **Tech Tags & Badges:** `sm` (`6px`) or `full` (`9999px`).

```yaml
rounded:
  sm: 6px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is fluid, spatial, and GPU-composited (`transform`, `opacity`, and `color` only). All animations respect `prefers-reduced-motion: reduce`, disabling 3D parallax, custom cursor trails, and continuous loops when reduced motion is requested.

```yaml
motion:
  state-change:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.16, 1, 0.3, 1)
  carousel-slide:
    duration: 500ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
```

## Voice & Content Strategy

- **Tone:** Direct, confident, and craft-focused. Avoids generic buzzwords ("Reimagine", "Elevate", "Seamlessly").
- **Bilingual Parity:** Every heading, navigation item, button, card, and footer label has complete **Uzbek (Latin)** (default) and **English** translations.
- **Honesty:** Statistics in About Me and demo projects (after TechZone) are clearly framed as editable/demo portfolio showcases rather than fabricated claims.
- **Action Labels:** Clear, outcome-driven verbs (`Explore My Work` / `Ishlarimni ko'rish`, `Order Now` / `Buyurtma berish`, `Live Demo` / `Jonli ko'rish`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
