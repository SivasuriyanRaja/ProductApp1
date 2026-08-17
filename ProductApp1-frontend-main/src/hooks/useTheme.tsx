/**
 * ================================================================
 * HOOK & PROVIDER: `useTheme` / `ThemeProvider`
 * ================================================================
 *
 * PURPOSE:
 * Global theme management system supporting Light, Dark, and System preference modes.
 *
 * FEATURES IMPLEMENTED:
 * - Theme mode state (`'light' | 'dark' | 'system'`)
 * - Persistence in `localStorage` (`app-theme` key)
 * - Media query listener for OS `prefers-color-scheme: dark`
 * - Dynamic `.dark` class toggle on HTML `document.documentElement`
 *
 * HOW IT WORKS:
 * 1. `ThemeProvider` initializes theme from `localStorage` or defaults to `'system'`.
 * 2. Evaluates resolved theme (`'light'` or `'dark'`).
 * 3. Appends or removes `.dark` CSS class on `document.documentElement`.
 * 4. Exposes `useTheme()` hook for child components to toggle mode.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useState, useEffect, createContext, useContext, useCallback, type ReactNode } from 'react';
import type { Theme, ThemeContextType } from '@/types/theme';

const STORAGE_KEY = 'app-theme';

// Context instance for theme state
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * Context provider component wrapping root application layout.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  // Initialize theme from localStorage or fallback to system default
  const [theme, setThemeState] = useState<Theme>(() => {
    return (localStorage.getItem(STORAGE_KEY) as Theme) || 'system';
  });

  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('light');

  // Evaluates effective theme and updates document HTML class
  const updateResolvedTheme = useCallback((currentTheme: Theme) => {
    let activeTheme: 'light' | 'dark';
    if (currentTheme === 'system') {
      activeTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } else {
      activeTheme = currentTheme;
    }
    setResolvedTheme(activeTheme);

    const root = document.documentElement;
    if (activeTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, []);

  // Sets theme mode and persists choice to localStorage
  const setTheme = useCallback((newTheme: Theme) => {
    localStorage.setItem(STORAGE_KEY, newTheme);
    setThemeState(newTheme);
  }, []);

  // Listen to OS system color scheme changes if theme is set to 'system'
  useEffect(() => {
    updateResolvedTheme(theme);

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      if (theme === 'system') {
        updateResolvedTheme('system');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme, updateResolvedTheme]);

  return (
    <ThemeContext.Provider value={{ theme, resolvedTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

/**
 * Custom React hook for consuming global theme context.
 *
 * @returns {ThemeContextType} `{ theme, resolvedTheme, setTheme }`
 */
export function useTheme(): ThemeContextType {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

