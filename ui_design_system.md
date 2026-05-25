# QA Tool UI Design System (Stitch Model)

This document is a highly structured **Design System Specification** for the Build QA Tool. Following principles similar to Google Stitch, this document allows future AI agents and developers to quickly understand the UI tokens, components, and layout architecture of the system to generate consistent future updates.

---

## 1. Core Tokens (Variables)
All styles are driven by CSS custom properties defined in `:root`. **Do not hardcode hex codes or pixel radii.**

### Colors
- **Surfaces**: 
  - `--surface-0`: `#FFFFFF` (Base cards, components)
  - `--surface-1`: `#F8FAFC` (Secondary backgrounds, table rows)
  - `--surface-2`: `#F1F5F9` (Tertiary/hover states)
- **Ink / Text**:
  - `--ink-900`: `#0D1F1A` (Primary actions, top nav)
  - `--text-primary`: `#0F172A` (Headings, body text)
  - `--text-secondary`: `#475569` (Subtitles, secondary text)
  - `--border-subtle`: `#E2E8F0` (All dividers and borders)
- **Brand Accents**:
  - `--brand-lime`: `#C5F955` (Avatar backgrounds, highlights)
- **Semantic Status**:
  - **Pass**: `--status-pass` (`#16A34A`), `--status-pass-bg` (`#DCFCE7`)
  - **Fail**: `--status-fail` (`#DC2626`), `--status-fail-bg` (`#FEE2E2`)
  - **Ignore**: `--status-ignore` (`#D97706`), `--status-ignore-bg` (`#FEF3C7`)

### Metrics
- **Border Radius**: `--radius-sm` (8px), `--radius-md` (12px), `--radius-lg` (16px), `--radius-xl` (20px), `--radius-full` (9999px)
- **Elevation / Shadows**:
  - `--elev-1`: Subtle card shadows
  - `--elev-2`: Hover state shadows
  - `--elev-focus`: Focus rings (3px `--brand-lime` glow)
- **Transitions**:
  - `--transition-fast`: 150ms ease-out (hover effects)
  - `--transition-standard`: 220ms cubic-bezier (layout shifts, accordions)

---

## 2. Layout Architecture
The application layout relies heavily on flexbox and CSS grids.

### App Scaffolding
- **`.top-nav`**: Sticky top navigation bar. Height: 60px. Flex row layout.
- **`.panel-left`**: Fixed left sidebar for audit scorecard. Default width: 320px. Includes a `.collapsed` state (80px width) managed by JS.
- **`.panel-right`**: Main content area holding the accordion list. Margins adapt based on the sidebar's collapsed state.

### Structural Utilities
- Use `.flex`, `.items-center`, `.justify-between` for row-based alignment.
- Use `.gap-2` (8px), `.gap-3` (12px), `.gap-4` (16px) for spacing.

---

## 3. Component Library

### Inputs & Forms
- **`.input-main`**: Standard text input. Inherits `--surface-0` and `--border-subtle`. Animates box-shadow to `--elev-focus` on interaction.
- **`.custom-checkbox`**: Wrapper for hiding native checkboxes. Paired with `.checkmark` to draw the custom box and animated tick using borders.

### Buttons & Chips
- **`.btn-primary`**: Uses `--ink-900`. Dark, prominent call-to-action.
- **`.btn-feedback`**: Transparent pill with a `--brand-lime` border used in the Top Nav.
- **`.badge`**: Status pills (`.badge-success`, `.badge-error`, `.badge-warning`). Fully rounded borders and uppercase tracking.

### The Accordion System (Checkpoints)
The core interactive pattern is the `accordion-item`.
- **`.accordion-header`**: Flex container. Contains title, info tooltip, status badge, action icons, and rotating `.ah-chevron`.
- **`.accordion-body`**: The expandable container. State is toggled via the `.open` class on `.accordion-item`.

---

## 4. Custom Variants (Data Rendering Views)
Future agents adding new data visualizations must inject them via the `renderCheckpointBody()` dispatcher in `app.js`.

### Variant: `table` (Default)
Renders a standard generic table for missing items or generic rules.
- **Classes**: `.audit-table`, `.audit-row`, `.diff-added`, `.diff-missing`.

### Variant: `hero-presence` (Media Comparison)
Renders a side-by-side split view comparing Expected vs Actual assets.
- **Structure**: 
  - `.hero-presence-view`: The outer padded wrapper (`--surface-1`).
  - `.hero-media-container`: A 2-column CSS Grid.
  - `.hero-media-box`: The card holding a `.hero-media-header` and `.hero-media-preview` (img/video with `object-fit: cover`).
  - `.hero-reason-alert`: A status block taking `--status-fail-bg` or `--status-pass-bg` styling depending on the result.

### Variant: `contact`
Renders detail cards for business information.
- **Structure**: Uses `.inner-record` blocks with a `.detail-grid` CSS grid of mini data cards.

---

## 5. Agent Instructions for Future Updates
When extending this codebase, adhere to these rules:
1. **Never Hardcode Styles**: Always check `:root` for an applicable token (`var(--surface-1)`, `var(--border-subtle)`) before adding custom hex colors.
2. **Component Reuse**: Do not reinvent cards. Wrap new data in standard `.card` or `.accordion-item` structures.
3. **Responsive Design**: Assume desktop-first but apply `@media (max-width: 768px)` blocks specifically to wrap `.flex` rows or alter `grid-template-columns` (e.g., turning 2-col grids into 1fr).
4. **Icons**: The system uses `lucide` icons via `data-lucide` attributes. Always run `lucide.createIcons()` after dynamically injecting HTML.
