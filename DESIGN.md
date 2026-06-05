---
name: Protocol Dark
colors:
  surface: '#15121c'
  surface-dim: '#15121c'
  surface-bright: '#3b3743'
  surface-container-lowest: '#0f0d16'
  surface-container-low: '#1d1a24'
  surface-container: '#211e28'
  surface-container-high: '#2c2833'
  surface-container-highest: '#37333e'
  on-surface: '#e7e0ef'
  on-surface-variant: '#cbc3d9'
  inverse-surface: '#e7e0ef'
  inverse-on-surface: '#322f3a'
  outline: '#948ea2'
  outline-variant: '#494456'
  surface-tint: '#cdbdff'
  primary: '#cdbdff'
  on-primary: '#370095'
  primary-container: '#7035fd'
  on-primary-container: '#e9dfff'
  inverse-primary: '#6929f6'
  secondary: '#cdbdff'
  on-secondary: '#361c7a'
  secondary-container: '#4f3894'
  on-secondary-container: '#c0acff'
  tertiary: '#ffb692'
  on-tertiary: '#562000'
  tertiary-container: '#ab4700'
  on-tertiary-container: '#ffddcf'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e8deff'
  primary-fixed-dim: '#cdbdff'
  on-primary-fixed: '#20005f'
  on-primary-fixed-variant: '#5000d0'
  secondary-fixed: '#e8deff'
  secondary-fixed-dim: '#cdbdff'
  on-secondary-fixed: '#20005f'
  on-secondary-fixed-variant: '#4d3691'
  tertiary-fixed: '#ffdbcb'
  tertiary-fixed-dim: '#ffb692'
  on-tertiary-fixed: '#341000'
  on-tertiary-fixed-variant: '#7a3000'
  background: '#15121c'
  on-background: '#e7e0ef'
  surface-variant: '#37333e'
typography:
  headline-md:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: 24px
  headline-sm:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  body-md:
    fontFamily: Inter
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 18px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.05em
  code-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '400'
    lineHeight: 20px
  code-sm:
    fontFamily: JetBrains Mono
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  sidebar_width: 260px
  header_height: 48px
  gutter: 1px
---

## Brand & Style

The design system is engineered for high-performance technical environments where information density and clarity are paramount. It adopts a **Corporate/Modern** aesthetic with a heavy emphasis on utility and structural precision. 

The brand personality is professional, precise, and developer-centric. It prioritizes the "tool" aspect of the interface, ensuring that the UI recedes to let the user's data—API requests, code snippets, and JSON responses—take center stage. The visual language uses subtle borders and distinct tonal layering rather than heavy shadows to create a workspace that feels organized and indestructible under heavy use. The new palette introduces a sophisticated violet-core identity, moving away from high-contrast industrial colors toward a more refined, modern technical aesthetic.

## Colors

The palette is rooted in a deep, cool-toned foundation to reduce eye strain during long development sessions. 

- **Foundation:** The base background provides a solid anchor for surface layers that create depth for panels and sidebars.
- **Accents:** Vibrant purple (`#7035fd`) serves as the primary action color. Secondary and tertiary tones are used for structural distinction and semantic meaning. HTTP methods utilize a specific color-coding system (GET: Lavender, POST: Rust/Orange, DELETE: Red) to allow for instant visual parsing.
- **Borders:** A medium-low contrast muted violet-grey is used for all structural divisions, replacing the need for shadows and maintaining a clean, "blueprint" feel.

## Typography

This design system utilizes a dual-font strategy to separate interface controls from technical data.

- **Interface:** **Inter** is used for all UI labels, navigation, and inputs. It is set at smaller-than-average sizes (12px-13px) to facilitate high information density without sacrificing legibility.
- **Data & Code:** **JetBrains Mono** is used exclusively for code editors, JSON/XML responses, and technical parameters. Its clear character distinction (like 0 vs O) is critical for debugging.
- **Hierarchy:** We use `label-caps` for section headers (e.g., "QUERY PARAMS", "HEADERS") to create clear visual anchors within dense property panels.

## Layout & Spacing

The layout is a **Fixed-Fluid hybrid** designed for a complex multi-pane workspace.

- **Grid:** A strict 4px spacing unit ensures mathematical alignment across nested components.
- **Structure:** A fixed left sidebar (`260px`) contains navigation and history. The main content area is fluid, subdivided into tabbed panes for request configuration and response data.
- **Panels:** We use "Gutter" spacing of 1px (using border-color) to separate adjacent panels, creating a seamless, windowed environment.
- **Density:** Padding is kept tight (`8px` to `12px`) to maximize the visible lines of code and data.

## Elevation & Depth

In this design system, depth is communicated through **Tonal Layers** and **Subtle Outlines** rather than traditional shadows.

1.  **Level 0 (Base):** The darkest application background used for the main workspace.
2.  **Level 1 (Surface):** A slightly lighter tone used for sidebars, headers, and secondary panels.
3.  **Level 2 (In-lay):** A recessed tone used inside cards and input fields to indicate "editable" or "container" space.
4.  **Borders:** All elevations are defined by `1px` solid borders. 

Popovers and modals are the only elements that utilize a high-blur, low-opacity shadow to provide clear separation from the primary workspace.

## Shapes

The design system uses a **Soft** shape language to maintain a professional, technical appearance.

- **Standard Elements:** Buttons, input fields, and chips use a `0.25rem` (4px) radius. This provides a slight softening of the "grid" without looking "bubbly."
- **Tabs:** Request tabs utilize the same `4px` radius on top corners only, reinforcing their connection to the panel below.
- **Inner Elements:** Nested components within a panel should always have a smaller or equal radius to the container to maintain visual nested harmony.

## Components

- **Buttons:** Primary buttons use the Purple (`#7035fd`) accent. Secondary buttons use a ghost style with a subtle border. Action buttons (e.g., "Send") should be prominent with bold typography.
- **HTTP Method Chips:** Small, uppercase badges with a background opacity of 15% of the method's color and a 100% opaque text label.
- **Tabs:** Active tabs are indicated by a 2px bottom border in the primary purple accent color and a slightly lighter surface background. Inactive tabs blend into the header.
- **Input Fields:** Recessed background with a subtle border. On focus, the border transitions to the primary accent color.
- **Code Blocks:** A container with a slightly different background than the UI, utilizing JetBrains Mono. Key-value pairs in JSON should be syntax-highlighted using the system's semantic palette.
- **Data Tables:** Used for Headers and Params. Minimalist design with no vertical borders, only horizontal dividers, using the `body-sm` typography level.