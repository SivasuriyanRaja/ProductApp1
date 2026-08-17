/**
 * ================================================================
 * FILE: src/types/theme.ts
 * ================================================================
 *
 * PURPOSE:
 * Shared TypeScript type definitions for dark/light mode theme context.
 * ================================================================
 */

/**
 * Supported UI theme mode options.
 */
export type Theme = 'light' | 'dark' | 'system';

/**
 * Shape of ThemeContext state exposed by `useTheme` hook.
 */
export interface ThemeContextType {
  theme: Theme;
  resolvedTheme: 'light' | 'dark';
  setTheme: (theme: Theme) => void;
}

