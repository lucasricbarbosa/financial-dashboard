"use client";

import { createGlobalStyle } from "styled-components";

/**
 * Centralized global reset + base element normalization.
 *
 * This is the ONLY place global CSS lives — it replaces the former
 * `globals.css`. Everything reads from the theme, so the reset stays in sync
 * with the design system. Component styling belongs in styled components,
 * not here.
 */
export const GlobalStyle = createGlobalStyle`
  /*
   * Theme palette as CSS custom properties. Light is the default (:root);
   * adding the \`dark\` class to <html> swaps the values. The styled-components
   * theme references these via \`var(--token)\`, so a single class toggle
   * re-themes the whole app with no React work and no flash.
   */
  :root {
    color-scheme: light;

    --background: oklch(0.9892 0.0054 117.92);
    --foreground: oklch(0.2077 0.0398 265.75);
    --card: oklch(1 0 0);
    --card-foreground: oklch(0.2077 0.0398 265.75);
    --popover: oklch(1 0 0);
    --popover-foreground: oklch(0.2077 0.0398 265.75);
    --primary: oklch(0.8871 0.2122 128.5);
    --primary-hover: oklch(0.82 0.2122 128.5);
    --primary-foreground: oklch(0 0 0);
    --secondary: oklch(0.3717 0.0392 257.29);
    --secondary-foreground: oklch(0.9842 0.0034 247.86);
    --muted: oklch(0.9683 0.0069 247.9);
    --muted-foreground: oklch(0.5544 0.0407 257.42);
    --accent: oklch(0.9162 0.1438 152.3);
    --accent-foreground: oklch(0.4479 0.1083 151.33);
    --destructive: oklch(0.6368 0.2078 25.33);
    --warning: oklch(0.7686 0.1647 70.08);
    --info: oklch(0.6231 0.188 259.81);
    --border: oklch(0.9288 0.0126 255.51);
    --border-strong: oklch(0.86 0.0126 255.51);
    --input: oklch(0.9288 0.0126 255.51);
    --ring: oklch(0.8871 0.2122 128.5);
    --focus-ring: oklch(0.8871 0.2122 128.5 / 0.4);
    --overlay: oklch(0.2077 0.0398 265.75 / 0.45);

    --chart-1: oklch(0.8871 0.2122 128.5);
    --chart-2: oklch(0.3717 0.0392 257.29);
    --chart-3: oklch(0.7227 0.192 149.58);
    --chart-4: oklch(0.5544 0.0407 257.42);
    --chart-5: oklch(0.7107 0.0351 256.79);

    --sidebar: oklch(1 0 0);
    --sidebar-foreground: oklch(0.2077 0.0398 265.75);
    --sidebar-primary: oklch(0.8871 0.2122 128.5);
    --sidebar-primary-foreground: oklch(0 0 0);
    --sidebar-accent: oklch(0.9842 0.0034 247.86);
    --sidebar-accent-foreground: oklch(0.2077 0.0398 265.75);
    --sidebar-border: oklch(0.9683 0.0069 247.9);
    --sidebar-ring: oklch(0.8871 0.2122 128.5);
  }

  .dark {
    color-scheme: dark;

    --background: oklch(0.1288 0.0406 264.7);
    --foreground: oklch(0.9842 0.0034 247.86);
    --card: oklch(0.2077 0.0398 265.75);
    --card-foreground: oklch(0.9842 0.0034 247.86);
    --popover: oklch(0.2077 0.0398 265.75);
    --popover-foreground: oklch(0.9842 0.0034 247.86);
    --primary: oklch(0.8871 0.2122 128.5);
    --primary-hover: oklch(0.82 0.2122 128.5);
    --primary-foreground: oklch(0 0 0);
    --secondary: oklch(0.2795 0.0368 260.03);
    --secondary-foreground: oklch(0.9842 0.0034 247.86);
    --muted: oklch(0.2795 0.0368 260.03);
    --muted-foreground: oklch(0.7107 0.0351 256.79);
    --accent: oklch(0.3925 0.0896 152.54);
    --accent-foreground: oklch(0.8871 0.2122 128.5);
    --destructive: oklch(0.4437 0.1613 26.9);
    --warning: oklch(0.7686 0.1647 70.08);
    --info: oklch(0.6231 0.188 259.81);
    --border: oklch(0.2795 0.0368 260.03);
    --border-strong: oklch(0.38 0.0368 260.03);
    --input: oklch(0.2795 0.0368 260.03);
    --ring: oklch(0.8871 0.2122 128.5);
    --focus-ring: oklch(0.8871 0.2122 128.5 / 0.4);
    --overlay: oklch(0 0 0 / 0.6);

    --chart-1: oklch(0.8871 0.2122 128.5);
    --chart-2: oklch(0.6231 0.188 259.81);
    --chart-3: oklch(0.7227 0.192 149.58);
    --chart-4: oklch(0.6268 0.2325 303.9);
    --chart-5: oklch(0.7686 0.1647 70.08);

    --sidebar: oklch(0.1288 0.0406 264.7);
    --sidebar-foreground: oklch(0.9842 0.0034 247.86);
    --sidebar-primary: oklch(0.8871 0.2122 128.5);
    --sidebar-primary-foreground: oklch(0 0 0);
    --sidebar-accent: oklch(0.2795 0.0368 260.03);
    --sidebar-accent-foreground: oklch(0.9842 0.0034 247.86);
    --sidebar-border: oklch(0.2795 0.0368 260.03);
    --sidebar-ring: oklch(0.8871 0.2122 128.5);
  }

  /* Reset: predictable box model + zero default spacing */
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    height: 100%;
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  body {
    min-height: 100%;
    font-family: ${({ theme }) => theme.typography.fontFamily.sans};
    font-size: ${({ theme }) => theme.typography.sizes.md};
    line-height: ${({ theme }) => theme.typography.lineHeights.normal};
    color: ${({ theme }) => theme.colors.text};
    background-color: ${({ theme }) => theme.colors.background};
    transition:
      background-color 0.2s ease,
      color 0.2s ease;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  /* Normalize media elements */
  img,
  picture,
  video,
  canvas,
  svg {
    display: block;
    max-width: 100%;
  }

  /* Inherit typography on form controls */
  input,
  button,
  textarea,
  select {
    font: inherit;
    color: inherit;
  }

  /* Headings inherit weight/size from components, not the UA stylesheet */
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    font-size: inherit;
    font-weight: inherit;
  }

  /* Avoid text overflow on long words */
  p,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    overflow-wrap: break-word;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  ul,
  ol {
    list-style: none;
  }

  button {
    background: none;
    border: none;
    cursor: pointer;
  }

  :focus-visible {
    outline: 2px solid ${({ theme }) => theme.colors.primary};
    outline-offset: 2px;
  }

  #__next,
  body > div:first-child {
    isolation: isolate;
  }
`;
