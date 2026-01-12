# Lotto Number Generator

## Overview

A simple, responsive web application that generates random lottery numbers. The application will feature a clean, modern design and be built using HTML, CSS, and JavaScript, leveraging Web Components for modularity.

## Project Outline

### Style and Design

*   **Layout:** A centered, single-column layout that is responsive to different screen sizes.
*   **Color Palette:** A vibrant and energetic color scheme with a dark background, bright text, and colorful accents for the generated numbers.
*   **Typography:** Expressive and clear typography to enhance readability.
*   **Visual Effects:**
    *   Subtle noise texture for the background.
    *   Multi-layered drop shadows for a sense of depth.
    *   "Glow" effect for interactive elements like the button.
    *   Smooth animations for the number display.
*   **Iconography:** Use of a "ticket" or "star" icon for the button to enhance user understanding.

### Features

*   **Lotto Number Generator:**
    *   Generates a set of 6 unique random numbers between 1 and 49.
    *   Displays the generated numbers in a clear and visually appealing way.
*   **Web Component:** The entire lotto generator will be encapsulated in a `<lotto-generator>` custom element.
*   **Responsive Design:** The layout will adapt to both mobile and desktop screens.

## Current Plan

1.  **Create `blueprint.md`:** Document the project's purpose, design, features, and the current development plan.
2.  **Update `index.html`:**
    *   Set up the basic HTML structure with a new title.
    *   Include the `<lotto-generator>` custom element.
3.  **Update `style.css`:**
    *   Implement the modern design with a dark theme, vibrant colors, and responsive layout.
4.  **Update `main.js`:**
    *   Create the `LottoGenerator` web component.
    *   Implement the logic for generating and displaying unique random numbers.
