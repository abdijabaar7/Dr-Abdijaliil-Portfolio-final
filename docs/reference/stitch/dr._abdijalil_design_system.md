---
name: "Dr. Abdijalil — International Orthopaedic & Trauma Care"
description: "An editorial luxury, clinical, and interactive 3D anatomical design system for Dr. Abdijalil Abdiwahab Adan in Mogadishu, Somalia, supporting English/Somali and Light/Dark modes."
---

## Overview

This design system powers the personal medical portfolio and clinical administration suite for **Dr. Abdijalil Abdiwahab Adan** (Medical Doctor | Orthopaedics & Trauma Care, Mogadishu, Somalia). It unifies four complementary visual directions under one international healthcare identity:

1. **Premium Luxury (Homepage / Hero):** Deep teal anchors (`#061A1B`), generous whitespace, editorial portraiture, and restrained micro-interactions that convey surgical precision and international stature.
2. **Minimal Modern (About):** Editorial typography, structured timelines, and calm breathing room that highlight verified biography and credentials without clutter.
3. **Clinical Professional (Expertise & Booking):** Crisp white and soft mint surfaces, primary teal accents, and high-legibility forms designed for patient trust and accessibility.
4. **Creative 3D Medical (Orthopaedic Treatments):** Interactive anatomical visualization on a deep teal stage with aqua teal highlights, smooth transitions, and medically responsible disclaimers.

Target audiences include orthopaedic and trauma patients in Mogadishu and internationally, referring physicians, and hospital management. Every surface supports both **Light Mode** and **Dark Mode**, and layouts accommodate **English (default)** and **Somali** copy with generous line-height and flexible containers.

## Colors

The palette pairs authoritative **Primary Teal (`#0A8281`)** and **Secondary Teal (`#1EA1A0`)** with **Soft Mint (`#EAF7F7`)**, **Light Aqua (`#C2EAED`)**, **Aqua Teal (`#9CD8D9`)**, and **Muted Teal (`#6BADB2`)**. Light mode uses crisp **Background (`#F4FAFA`)** and **White (`#FFFFFF`)** cards with **Soft Mint (`#EAF7F7`)** tonal containers; Dark mode uses **Deep Teal (`#061A1B`)** grounds and **`#0B292A`** elevated surfaces with high-contrast off-white typography.

- **Primary Teal:** Anchors navigation, primary CTAs, and authoritative brand surfaces in light mode; shifts to **Aqua Teal (`#9CD8D9`)** in dark mode for clear contrast.
- **Secondary Teal:** Drives interactive medical highlights, active states, and dark-mode accents.
- **Soft Mint / Light Aqua:** Provides soft tonal containers for statistics, callouts, and anatomical educational panels.
- **Status Colors:** Reserved strictly for appointment statuses (Confirmed, Pending, Cancelled) and form validation—never used decoratively.

```yaml
colors:
  primary-teal: "#0A8281"
  secondary-teal: "#1EA1A0"
  soft-mint: "#EAF7F7"
  light-aqua: "#C2EAED"
  aqua-teal: "#9CD8D9"
  muted-teal: "#6BADB2"
  deep-teal: "#061A1B"
  success: "#0F766E"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#0A8281"
    on-primary: "#FFFFFF"
    secondary: "#0A8281"
    on-secondary: "#FFFFFF"
    tertiary: "#EAF7F7"
    on-tertiary: "#0E2425"
    surface: "#F4FAFA"
    on-surface: "#0E2425"
    surface-container: "#FFFFFF"
    surface-container-low: "#EAF7F7"
    on-surface-variant: "#3D5A5C"
    outline: "#6BADB2"
    outline-variant: "#C2EAED"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
  dark:
    primary: "#9CD8D9"
    on-primary: "#061A1B"
    secondary: "#1EA1A0"
    on-secondary: "#061A1B"
    tertiary: "#0E3334"
    on-tertiary: "#EAF7F7"
    surface: "#061A1B"
    on-surface: "#EAF7F7"
    surface-container: "#0B292A"
    surface-container-low: "#082021"
    on-surface-variant: "#9CD8D9"
    outline: "#3B6E72"
    outline-variant: "#144244"
    error: "#FCA5A5"
    on-error: "#450A0A"
```

## Typography

**Plus Jakarta Sans** leads all display, headline, and title roles with geometric clarity and warm editorial authority. **Inter** serves all body copy, clinical descriptions, form labels, and navigation items for effortless readability in both English and Somali. **JetBrains Mono** is used sparingly for appointment IDs, clinical reference codes, and tabular metric readouts.

```yaml
typography:
  display-xl:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 72px
    fontWeight: 700
    lineHeight: 76px
    letterSpacing: -2.0px
  display-xl-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.6px
  display-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 56px
    fontWeight: 700
    lineHeight: 64px
    letterSpacing: -1.2px
  display-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 44px
    fontWeight: 700
    lineHeight: 52px
    letterSpacing: -0.8px
  display-md-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.4px
  headline-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.3px
  headline-sm:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Plus Jakarta Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "JetBrains Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0px
```

## Layout & Spacing

The public website uses a **12-column Fluid-to-Max-Width Grid** (`max-w-7xl`, 1280px–1440px) with generous vertical section rhythm (`64px`–`96px` on desktop, `40px`–`48px` on mobile) and a strict `4px`/`8px` spacing scale. The Admin Dashboard uses a persistent `260px` left sidebar on desktop (collapsible drawer on mobile/tablet) paired with a responsive multi-column workspace grid. All bilingual English/Somali text containers allow flexible height (`min-h-*`, never fixed height) so longer Somali phrases wrap cleanly without clipping.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **tonal surface layering** (`surface` → `surface-container-low` → `surface-container`) paired with crisp `1px` `outline-variant` borders and subtle, diffused ambient shadows tinted with navy (`rgba(16, 42, 67, 0.06)`). Avoid heavy drop shadows, excessive glassmorphism, or neon glow effects.

## Shapes

Corner radii are restrained and clinical: `8px` (`DEFAULT`) for inputs and buttons, `12px` (`md`) for cards and specialty tiles, `16px` (`lg`) for feature panels and modals, and `9999px` (`full`) for status pills, language toggles, and doctor avatars.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, clinical, and purposeful. Interactive hover states and theme/language switches respond within `150ms`; section reveals and anatomical region transitions decelerate smoothly over `250ms`–`650ms`. Only `transform`, `opacity`, and color properties animate, and `prefers-reduced-motion: reduce` disables all non-essential motion across all screens.

### GSAP ScrollTrigger & Animation Specification (Production)
- **Cinematic Hero Entrance:** Staggered headline (`y: 24 -> 0`, `opacity: 0 -> 1`, `0.7s`, `power3.out`, `stagger: 0.08s`) paired with portrait mask reveal (`clip-path: inset(0 0 100% 0) -> inset(0 0 0% 0)`).
- **ScrollTrigger Section Reveals:** Trigger at `start: "top 82%"`, `once: true`, animating child cards with `stagger: 0.08s`, `duration: 0.6s`, `ease: "power2.out"`.
- **Parallax Photography & Image Masking:** Subtle vertical scrub (`yPercent: -6` to `6`) on editorial clinic/doctor photography with `overflow-hidden` rounded containers.
- **Animated Statistics:** Count-up from `0` to `1,000+`, `2+`, and `4.5/5` on viewport entry (`tabular-nums`).
- **Floating Decorative Medical Elements:** Gentle `translateY(-6px <-> 6px)` ambient oscillation (`4s ease-in-out infinite`) on hero metric badges.
- **Navigation & Button Feedback:** `150ms`–`200ms` underline/color transitions and subtle `scale(0.97)` press feedback.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## 3D Anatomy Production Specification (Three.js / React Three Fiber)

Static holographic imagery in the design prototype serves strictly as a **visual reference placeholder** (`Visual Reference Preview · Live WebGL GLB/GLTF loads in production`). Production implementation must render a real, anatomically proportioned 3D human skeleton:

- **Engine & Asset:** Three.js / `@react-three/fiber` + `@react-three/drei` loading `/models/human-skeleton-v1.glb` (Draco-compressed GLB/GLTF).
- **Camera & OrbitControls:** `OrbitControls` with `enableDamping: true`, `dampingFactor: 0.06`, `minDistance: 0.8`, `maxDistance: 3.2`, full 360° azimuth rotation, and smooth camera lerp (`650ms cubic-bezier(0.22, 1, 0.36, 1)`) between presets:
  - **Anterior (Front) Preset:** `[0, 0.95, 2.4]`
  - **Posterior (Back) Preset:** `[0, 0.95, -2.4]`
- **Mesh Selection & Highlighting:** Raycasted mesh click/hover highlights the selected bone/joint (`emissive: #1EA1A0`, `emissiveIntensity: 0.65`) and smoothly focuses the camera target on the joint's `[x, y, z]` coordinates (`Spine_Vertebrae`, `Joint_Shoulder_L`, `Joint_Elbow_L`, `Joint_Wrist_L`, `Pelvis_Hip_L`, `Joint_Knee_R`, `Joint_Ankle_R`, `Foot_Arch_R`).

## Voice & Content Strategy

- **Tone of voice:** Compassionate, authoritative, and clinically transparent. Warm toward patients, precise for referring colleagues. Never sensationalist or promotional.
- **Capitalisation:** Title Case for primary navigation, specialty names, and hero headlines; sentence case for body copy, form labels, and educational descriptions.
- **Medical Integrity & Placeholders:** Never invent academic degrees, university names, certifications, hospital affiliations, or patient testimonials. Clearly mark unverified fields as `[Editable Placeholder]` and sample patient feedback as `Sample Placeholder — Verified patient reviews pending authorization`. Anatomical visuals carry clear educational disclaimers.
- **Bilingual Parity:** Every visible interface element across all 11 screens supports seamless switching between **English (EN)** and **Somali (SO)** (`Soomaali`).
- **Numbers & Dates:** Use `tabular-nums` for all statistics (`1,000+`, `2+`, `4.5/5`), dates, and appointment times.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
- **Tabs** → `@components/tabs.html` — `tabs-horizontal`, `tabs-with-icon`
