# QA Tool CSS Documentation

This document explains each CSS rule defined in `style.css`. It is intended to help agents and developers easily understand, edit, and reuse styles when adding new elements or pages.

## CSS Variables (`:root`)
**When/Where to use:** Use these variables instead of hardcoded colors or sizing for all future styles to maintain consistency across the app.
- **`--sidebar-width`, `--header-height`**: Layout dimensions. Use when positioning fixed elements like navbars or sidebars.
- **Colors (`--bg-main`, `--text-primary`, `--accent-color`, etc.)**: The core color palette. Use for backgrounds, text, borders, and buttons.

## Global Resets (`*`, `body`)
**When/Where to use:** Applies automatically.
- **`*`**: Sets `box-sizing: border-box` and removes default margins/padding.
- **`body`**: Sets the default Inter font, background color (`--bg-main`), text color, and basic typography smoothing.

## Navigation & Layout
**When/Where to use:** Use for main application scaffolding.
- **`.top-nav`**: Use for the main sticky top navigation bar. It includes a glassmorphism effect (`backdrop-filter: blur()`).
- **`.logo-group`**: Wraps the logo image and app title in the top navigation.
- **`.main-layout`**: Use as the primary wrapper for page content below the top nav. It automatically margins itself below the fixed header.

## Landing Page Specifics
**When/Where to use:** Use these for the specific layout of the initial landing screen.
- **`.landing-card`**: A centered, elevated card container (`--bg-card`) with a subtle shadow and rounded corners. Use this to encapsulate primary forms or actions.
- **`.search-box.landing-input-wrapper`**: A specialized wrapper for the Iris ID input. Includes hover/focus states that animate a subtle accent border glow when the user clicks inside.

## Custom Checkboxes
**When/Where to use:** Use whenever a stylized checkbox is required (hides the default browser checkbox).
- **`.custom-checkbox`**: The wrapper `<label>` element. Applies flexbox alignment.
- **`.checkmark`**: The visual square box that represents the checkbox. Handles the background and border transitions.
- **`.custom-checkbox input:checked ~ .checkmark`**: Handles the checked state, filling the box with `--accent-color`.
- **`.checkmark:after`**: The actual white check icon (built using CSS borders rotated 45 degrees). It displays only when checked.
- **`.label-text`**: The text associated with the checkbox.

## Premium Buttons
**When/Where to use:** Use for all clickable actions instead of default buttons.
- **`.btn-premium`**: The base button class. Provides padding, rounded corners, font-weight, flex-alignment for text+icons, and transition timing.
- **`.primary`**: Use for primary calls to action (e.g., "Run Audit"). Features a solid `--accent-color` background, white text, and a distinct shadow that lifts on hover.
- **`.secondary`**: Use for secondary or alternate actions (e.g., "View Logs"). Features a transparent/card background with a subtle border that darkens on hover.

## Utilities & Animations
- **`.flex-1`**: Utility class to make an element take up available flex space (`flex: 1`). Use to make buttons stretch equally side-by-side.
- **`.fade-in`**: Applies a smooth upward fade animation when an element is first loaded. Use on primary cards or content sections.
- **`@keyframes fadeIn`**: The underlying animation definition for `.fade-in`.
