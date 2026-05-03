# Design System Inspired by Sanity — Minimal White Monospace Edition
## 1. Visual Theme & Atmosphere
This design system reimagines Sanity's developer-content platform as a luminous, paper-white command center — bright, precise, and deeply structured. The entire experience sits on a pure white canvas (`#ffffff`) that reads as the natural state of a tool built for people who value clarity and technical rigor. Where the original Sanity leaned into nocturnal darkness, this edition embraces the austerity of a fresh terminal window or a well-lit engineering workspace.

The signature typographic voice is now entirely monospace-driven — IBM Plex Mono serves as both the editorial display and functional UI typeface, with tight negative letter-spacing (-0.32px to -4.48px at display sizes) that gives headlines a compressed, engineered quality. At 112px hero scale with -4.48px tracking, the type feels machined — like precision-cut steel letterforms rendered in terminal green. This creates a single-register voice: pure developer credibility from the largest headline to the smallest label.

What makes this edition distinctive is the interplay between its monochromatic white palette and disciplined black accent punctuation. The neutral scale runs from pure white through a tightly controlled gray ramp (`#ffffff` -> `#f5f5f5` -> `#e0e0e0` -> `#b0b0b0` -> `#808080` -> `#404040` -> `#0a0a0a`) with no warm or cool bias — just pure, achromatic precision. Against this disciplined backdrop, a single black accent (`#0a0a0a`) lands with the impact of a cursor blink on a blank screen. The primary CTA (`#0a0a0a`) provides stark contrast in an otherwise light system.

**Key Characteristics:**
- Pure white canvas (`#ffffff`) as the default, natural environment — not a "light mode toggle" but the primary identity
- IBM Plex Mono with extreme negative tracking at display sizes, creating a precision-engineered typographic voice
- Pure achromatic gray scale — no warm or cool undertones, pure neutral discipline
- Single black accent punctuation: `#0a0a0a` against the white field
- Pill-shaped primary buttons (99999px radius) contrasting with subtle rounded rectangles (3-6px) for secondary actions
- Monospace as the sole typographic voice — no sans-serif counterweight
- Full-bleed white sections with content contained in measured max-width containers
- Hover states that shift to inverted black (`#0a0a0a` background, white text) across all interactive elements — a consistent "activation" signal

## 2. Color Palette & Roles
### Primary Brand
- **Pure White** (`#ffffff`): The primary canvas and dominant surface color. The foundation of the entire visual identity.
- **Near Black** (`#0a0a0a`): Used for maximum-contrast moments, deep overlays, primary CTA, and certain border accents.
- **Primary CTA Black** (`#0a0a0a`): The primary call-to-action color — stark black that serves as the main conversion point. Used for "Get Started" buttons and primary actions.

### Accent & Interactive
- **Inverted Black** (`#0a0a0a`): The universal hover/active state color across the entire system. Buttons, links, and interactive elements all invert to black background with white text on hover.
- **Light Gray** (`#e0e0e0`): Secondary gray variant used for accent backgrounds, badges, and subtle surface differentiation.
- **Terminal Green** (`#00aa00`): A vivid green used for success states and premium feature highlights. Used sparingly as a nod to terminal aesthetics.
- **Accent Red** (`#cc0000`): A pure red for error states and destructive actions.

### Surface & Background
- **Pure White** (`#ffffff`): Default page background and primary surface.
- **Light Surface** (`#f5f5f5`): Elevated surface color for cards, secondary containers, input backgrounds, and subtle layering above the base canvas.
- **Medium Gray** (`#e0e0e0`): Tertiary surface and border color for creating depth between light layers.
- **Near Black** (`#0a0a0a`): Used for inverted sections, dark-on-light text moments, and specific button surfaces.
- **Soft Gray** (`#f0f0f0`): Light surface for subtle background tints and alternating sections.

### Neutrals & Text
- **Black** (`#0a0a0a`): Primary text color on light surfaces, maximum legibility.
- **Dark Gray** (`#404040`): Secondary text, body copy on light surfaces, muted descriptions, and placeholder text.
- **Medium Gray** (`#808080`): Tertiary text, metadata, timestamps, and de-emphasized content.
- **Light Gray Text** (`#b0b0b0`): Text on dark/inverted surfaces.
- **White Text** (`#ffffff`): Primary text on black/dark button surfaces.

### Semantic
- **Error Red** (`#cc0000`): Destructive actions, validation errors, and critical warnings.
- **Success Green** (`#00aa00`): Success states and positive indicators.
- **Focus Ring** (`#0a0a0a`): Focus ring color for accessibility — 2px solid black.

### Border System
- **Light Border** (`#e0e0e0`): Primary border on light containers — barely visible, maintaining minimal containment.
- **Subtle Border** (`#f0f0f0`): Standard border for inputs, textareas, and card edges on light surfaces.
- **Medium Border** (`#d0d0d0`): More visible borders for emphasized containment and dividers.
- **Dark Border** (`#0a0a0a`): Border on inverted/dark elements or buttons needing contrast separation.

## 3. Typography Rules
### Font Family
- **Display / Headline**: `IBM Plex Mono`, fallback: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- **Body / UI**: `IBM Plex Mono`, fallback: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- **Code / Technical**: `IBM Plex Mono`, fallback: `ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
- **Fallback / CJK**: `Helvetica`, fallback: `Arial, Hiragino Sans GB, STXihei, Microsoft YaHei, WenQuanYi Micro Hei`

*Note: IBM Plex Mono is available on Google Fonts and serves as the sole typeface for this system — display, body, and code all share the same monospace voice.*

### Hierarchy
| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Display / Hero | IBM Plex Mono | 112px (7rem) | 400 | 1.00 (tight) | -4.48px | Maximum impact, compressed tracking |
| Hero Secondary | IBM Plex Mono | 72px (4.5rem) | 400 | 1.05 (tight) | -2.88px | Large section headers |
| Section Heading | IBM Plex Mono | 48px (3rem) | 400 | 1.08 (tight) | -1.68px | Primary section anchors |
| Heading Large | IBM Plex Mono | 38px (2.38rem) | 400 | 1.10 (tight) | -1.14px | Feature section titles |
| Heading Medium | IBM Plex Mono | 32px (2rem) | 500 | 1.24 (tight) | -0.32px | Card titles, subsection headers |
| Heading Small | IBM Plex Mono | 24px (1.5rem) | 500 | 1.24 (tight) | -0.24px | Smaller feature headings |
| Subheading | IBM Plex Mono | 20px (1.25rem) | 500 | 1.13 (tight) | -0.2px | Sub-section markers |
| Body Large | IBM Plex Mono | 18px (1.13rem) | 400 | 1.50 | -0.18px | Intro paragraphs, descriptions |
| Body | IBM Plex Mono | 16px (1rem) | 400 | 1.50 | normal | Standard body text |
| Body Small | IBM Plex Mono | 15px (0.94rem) | 400 | 1.50 | -0.15px | Compact body text |
| Caption | IBM Plex Mono | 13px (0.81rem) | 400-500 | 1.30-1.50 | -0.13px | Metadata, descriptions, tags |
| Small Caption | IBM Plex Mono | 12px (0.75rem) | 400 | 1.50 | -0.12px | Footnotes, timestamps |
| Micro / Label | IBM Plex Mono | 11px (0.69rem) | 500-600 | 1.00-1.50 | normal | Uppercase labels, tiny badges |
| Code Body | IBM Plex Mono | 15px (0.94rem) | 400 | 1.50 | normal | Code blocks, technical content |
| Code Caption | IBM Plex Mono | 13px (0.81rem) | 400-500 | 1.30-1.50 | normal | Inline code, small technical labels |
| Code Micro | IBM Plex Mono | 10-12px | 400 | 1.30-1.50 | normal | Tiny code labels, uppercase tags |

### Principles
- **Extreme negative tracking at scale**: Display headings at 72px+ use aggressive negative letter-spacing (-2.88px to -4.48px), creating a tight, engineered quality.
- **Single font, all registers**: IBM Plex Mono handles editorial display, functional UI text, and code. The weight range is narrow (400-500 for most, 500-600 only for tiny labels), keeping the voice consistent.
- **Tight headings, relaxed body**: Headings use 1.00-1.24 line-height (extremely tight), while body text breathes at 1.50. This contrast creates clear visual hierarchy.
- **Uppercase for technical labels**: IBM Plex Mono captions and small labels frequently use `text-transform: uppercase` with tight line-heights, creating a "system readout" aesthetic for technical metadata.
- **Monospace discipline**: Every text element uses the same typeface, creating a unified terminal-like aesthetic throughout the interface.

## 4. Component Stylings
### Buttons
**Primary CTA (Pill)**
- Background: Near Black (`#0a0a0a`)
- Text: White (`#ffffff`)
- Padding: 8px 16px
- Border Radius: 99999px (full pill)
- Border: none
- Hover: White (`#ffffff`) background, Near Black (`#0a0a0a`) text, 1px solid `#0a0a0a` border
- Font: 16px IBM Plex Mono, weight 400

**Secondary (Light Pill)**
- Background: Light Surface (`#f5f5f5`)
- Text: Dark Gray (`#404040`)
- Padding: 8px 12px
- Border Radius: 99999px (full pill)
- Border: 1px solid `#e0e0e0`
- Hover: Near Black (`#0a0a0a`) background, white text
- Font: 16px IBM Plex Mono, weight 400

**Outlined (Dark Pill)**
- Background: Near Black (`#0a0a0a`)
- Text: White (`#ffffff`)
- Padding: 8px
- Border Radius: 99999px (full pill)
- Border: 1px solid `#0a0a0a`
- Hover: White (`#ffffff`) background, Near Black (`#0a0a0a`) text
- Font: 16px IBM Plex Mono, weight 400

**Ghost / Subtle**
- Background: Light Surface (`#f5f5f5`)
- Text: Dark Gray (`#404040`)
- Padding: 0px 12px
- Border Radius: 5px
- Border: 1px solid `#e0e0e0`
- Hover: Near Black (`#0a0a0a`) background, white text
- Font: 16px IBM Plex Mono, weight 400

**Uppercase Label Button**
- Font: 11px IBM Plex Mono, weight 600, uppercase
- Background: transparent or `#f5f5f5`
- Text: Dark Gray (`#404040`)
- Letter-spacing: normal
- Used for tab-like navigation and filter controls

### Cards
**Light Content Card**
- Background: `#f5f5f5`
- Border: 1px solid `#e0e0e0` or `#f0f0f0`
- Border Radius: 6px
- Padding: 24px
- Text: Near Black (`#0a0a0a`) for titles, Dark Gray (`#404040`) for body
- Hover: subtle border color shift or elevation change

**Feature Card (Full-bleed)**
- Background: `#ffffff` or full-bleed image/gradient
- Border: none or 1px solid `#e0e0e0`
- Border Radius: 12px
- Padding: 32-48px
- Contains large imagery with overlaid text

### Inputs
**Text Input / Textarea**
- Background: Pure White (`#ffffff`)
- Text: Dark Gray (`#404040`)
- Border: 1px solid `#e0e0e0`
- Padding: 8px 12px
- Border Radius: 3px
- Focus: outline with `var(--focus-ring-color)` (black), 2px solid
- Focus background: shifts to `#f5f5f5`

**Search Input**
- Background: `#ffffff`
- Text: Dark Gray (`#404040`)
- Padding: 0px 12px
- Border Radius: 3px
- Placeholder: Medium Gray (`#808080`)

### Navigation
**Top Navigation**
- Background: Pure White (`#ffffff`) with backdrop blur
- Height: auto, compact padding
- Logo: left-aligned, monospace wordmark
- Links: IBM Plex Mono 16px, Dark Gray (`#404040`)
- Link Hover: Inverted Black (`#0a0a0a` background, white text)
- CTA Button: Near Black pill button right-aligned
- Separator: 1px border-bottom `#e0e0e0`

**Footer**
- Background: Pure White (`#ffffff`)
- Multi-column link layout
- Links: Dark Gray (`#404040`), hover to inverted
- Section headers: Near Black (`#0a0a0a`), 13px uppercase IBM Plex Mono

### Badges / Pills
**Neutral Subtle**
- Background: Light Surface (`#f5f5f5`)
- Text: Near Black (`#0a0a0a`)
- Padding: 8px
- Font: 13px IBM Plex Mono
- Border Radius: 99999px
- Border: 1px solid `#e0e0e0`

**Neutral Filled**
- Background: Near Black (`#0a0a0a`)
- Text: White (`#ffffff`)
- Padding: 8px
- Font: 13px IBM Plex Mono
- Border Radius: 99999px

## 5. Layout Principles
### Spacing System
Base unit: **8px**

| Token | Value | Usage |
|-------|-------|-------|
| space-1 | 1px | Hairline gaps, border-like spacing |
| space-2 | 2px | Minimal internal padding |
| space-3 | 4px | Tight component internal spacing |
| space-4 | 6px | Small element gaps |
| space-5 | 8px | Base unit -- button padding, input padding, badge padding |
| space-6 | 12px | Standard component gap, button horizontal padding |
| space-7 | 16px | Section internal padding, card spacing |
| space-8 | 24px | Large component padding, card internal spacing |
| space-9 | 32px | Section padding, container gutters |
| space-10 | 48px | Large section vertical spacing |
| space-11 | 64px | Major section breaks |
| space-12 | 96-120px | Hero vertical padding, maximum section spacing |

### Grid & Container
- Max content width: ~1440px (inferred from breakpoints)
- Page gutter: 32px on desktop, 16px on mobile
- Content sections use full-bleed backgrounds with centered, max-width content
- Multi-column layouts: 2-3 columns on desktop, single column on mobile
- Card grids: CSS Grid with consistent gaps (16-24px)

### Whitespace Philosophy
This edition uses aggressive vertical spacing between sections (64-120px) to create breathing room on the white canvas. Within sections, spacing is tighter (16-32px), creating dense information clusters separated by generous voids. This rhythm gives the page a "slides" quality — each section feels like its own focused frame, reminiscent of terminal output blocks.

### Border Radius Scale
| Token | Value | Usage |
|-------|-------|-------|
| radius-xs | 3px | Inputs, textareas, subtle rounding |
| radius-sm | 4-5px | Secondary buttons, small cards, tags |
| radius-md | 6px | Standard cards, containers |
| radius-lg | 12px | Large cards, feature containers, forms |
| radius-pill | 99999px | Primary buttons, badges, nav pills |

## 6. Depth & Elevation
### Shadow System
| Level | Value | Usage |
|-------|-------|-------|
| Level 0 (Flat) | none | Default state for most elements — light surfaces create depth through color alone |
| Level 1 (Subtle) | 0px 0px 0px 1px `#e0e0e0` | Border-like shadow for minimal containment without visible borders |
| Level 2 (Focus) | 0 0 0 2px `var(--color-black)` | Focus ring for inputs and interactive elements |
| Level 3 (Overlay) | Backdrop blur + semi-transparent white | Navigation overlay, modal backgrounds |

### Depth Philosophy
This edition's depth system is almost entirely **colorimetric** rather than shadow-based. Elevation is communicated through surface color shifts: `#ffffff` (ground) -> `#f5f5f5` (elevated) -> `#e0e0e0` (prominent) -> `#0a0a0a` (inverted/highest). This approach is native to light interfaces where traditional drop shadows would feel heavy. The few shadows that exist are ring-based (0px 0px 0px Npx) or blur-based (backdrop-filter) rather than offset shadows, maintaining the flat, precision-engineered aesthetic.

Border-based containment (1px solid `#e0e0e0` or `#d0d0d0`) serves as the primary spatial separator, with the border lightness calibrated to be visible but not dominant. The system avoids "floating card" aesthetics — everything feels mounted to the surface rather than hovering above it.

## 7. Do's and Don'ts
### Do
- Use the achromatic gray scale as the foundation — maintain pure neutral discipline with no warm/cool tinting
- Apply Inverted Black (`#0a0a0a`) consistently as the universal hover/active state across all interactive elements
- Use extreme negative letter-spacing (-2px to -4.48px) on display headings 48px and above
- Keep primary CTAs as full-pill shapes (99999px radius) with near black (`#0a0a0a`)
- Use IBM Plex Mono uppercase for all labels, tags, and system metadata
- Communicate depth through surface color (light-to-dark) rather than shadows
- Maintain monospace discipline — every text element should use IBM Plex Mono
- Use generous whitespace between sections to create breathing room

### Don't
- Introduce warm or cool tints into the gray scale — keep it strictly achromatic
- Use multiple typefaces — stick to IBM Plex Mono exclusively
- Apply drop shadows to cards or containers — rely on border and color shifts for depth
- Use bright, saturated accent colors beyond the single black accent
- Make borders too heavy or prominent — keep them hairline-thin and subtle
- Use loose letter-spacing on display headings — keep them tightly tracked
- Mix serif or sans-serif fonts with the monospace system
- Overcrowd sections — maintain generous whitespace between content clusters

## 8. Responsive Behavior
### Breakpoints
| Name | Width | Behavior |
|------|-------|----------|
| Mobile | < 640px | Single column, reduced padding, stacked navigation |
| Tablet | 640-1024px | 2-column grids, medium padding, condensed navigation |
| Desktop | > 1024px | Full multi-column layouts, maximum padding, expanded navigation |

### Touch Targets
- Minimum touch target: 44x44px on mobile
- Button padding scales proportionally: 12px 20px on mobile, 8px 16px on desktop
- Input fields expand to full width on mobile with 16px horizontal padding

### Collapsing Strategy
- Navigation collapses to hamburger menu below 768px
- Multi-column grids stack to single column below 640px
- Hero text scales down: 112px -> 64px -> 48px across breakpoints
- Section padding reduces: 120px -> 64px -> 32px across breakpoints

## 9. Agent Prompt Guide
### Quick Color Reference
- Background: `#ffffff` (white)
- Surface: `#f5f5f5` (light gray)
- Primary Text: `#0a0a0a` (near black)
- Secondary Text: `#404040` (dark gray)
- Accent: `#0a0a0a` (near black)
- Border: `#e0e0e0` (light gray)
- Success: `#00aa00` (terminal green)
- Error: `#cc0000` (red)

### Ready-to-Use Prompts
**For a landing page:**
"Build a landing page using the Minimal White Monospace design system. Use pure white background, IBM Plex Mono for all text, near-black (`#0a0a0a`) for primary actions. Maintain generous whitespace between sections. All buttons should be pill-shaped with inverted hover states."

**For a dashboard:**
"Create a dashboard using the Minimal White Monospace design system. Use light gray (`#f5f5f5`) cards on white background. All labels and metrics should use IBM Plex Mono. Use subtle borders (`#e0e0e0`) for card separation. Maintain the achromatic gray scale with no warm/cool tints."

**For a documentation site:**
"Build documentation pages using the Minimal White Monospace design system. Use IBM Plex Mono for all text including headings and body. Code blocks should use the same typeface. Maintain tight letter-spacing on headings (-2px to -4.48px at display sizes). Use generous vertical spacing between sections."
