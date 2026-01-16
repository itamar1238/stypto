/**
 * Design System Tokens
 *
 * Single source of truth for all design decisions.
 * Values reference CSS custom properties defined in globals.css
 */

export const tokens = {
  /**
   * Typography
   */
  typography: {
    display: {
      fontFamily: "var(--font-sans)",
      fontSize: "2rem", // 32px
      lineHeight: "2.5rem", // 40px
      fontWeight: 600,
      letterSpacing: "-0.02em",
    },
    body: {
      fontFamily: "var(--font-sans)",
      fontSize: "0.875rem", // 14px
      lineHeight: "1.5rem", // 24px
      fontWeight: 400,
      letterSpacing: "0",
    },
    bodyLarge: {
      fontFamily: "var(--font-sans)",
      fontSize: "1rem", // 16px
      lineHeight: "1.75rem", // 28px
      fontWeight: 400,
      letterSpacing: "0",
    },
    numeric: {
      fontFamily: "var(--font-mono)",
      fontVariantNumeric: "tabular-nums",
      fontWeight: 500,
      letterSpacing: "-0.01em",
    },
    label: {
      fontFamily: "var(--font-sans)",
      fontSize: "0.75rem", // 12px
      lineHeight: "1rem", // 16px
      fontWeight: 500,
      letterSpacing: "0.02em",
      textTransform: "uppercase" as const,
    },
  },

  /**
   * Colors
   */
  color: {
    background: "var(--background)",
    surface: "var(--surface)",
    foreground: "var(--foreground)",
    muted: "var(--muted)",
    border: "var(--border)",
    accent: "var(--accent)",
    positive: "var(--positive)",
    negative: "var(--negative)",
  },

  /**
   * Spacing scale (4px base)
   */
  spacing: {
    xs: "0.25rem", // 4px
    sm: "0.5rem", // 8px
    md: "1rem", // 16px
    lg: "1.5rem", // 24px
    xl: "2rem", // 32px
    "2xl": "3rem", // 48px
  },

  /**
   * Border radius
   */
  radius: {
    sm: "4px",
    md: "var(--radius)", // 8px
    lg: "12px",
  },

  /**
   * Breakpoints
   */
  breakpoint: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
  },
} as const;

export type Tokens = typeof tokens;
