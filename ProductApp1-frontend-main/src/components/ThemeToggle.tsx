/**
 * ================================================================
 * COMPONENT: `ThemeToggle`
 * ================================================================
 *
 * PURPOSE:
 * Interactive UI control pill for toggling between Light, Dark, and System theme modes.
 *
 * FEATURES IMPLEMENTED:
 * - Visual active state indicator
 * - Accessible aria-labels and tooltips
 * - Consumes `useTheme()` context hook
 * - Three mode triggers (`Light`, `Dark`, `System`)
 *
 * USED BY:
 * - Header components in `DashboardView`, `ProfileView`, `ResumeView`, `AssessmentView`, and `index.tsx`.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useTheme } from '@/hooks/useTheme';
import { Sun, Moon, Monitor } from 'lucide-react';
import { Button } from './ui/Button';

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '4px',
        backgroundColor: 'var(--bg-tertiary)',
        borderRadius: '9999px',
        border: '1px solid var(--border-color)',
        gap: '2px',
      }}
    >
      {/* Light Mode Button */}
      <Button
        variant={theme === 'light' ? 'primary' : 'ghost'}
        size="sm"
        onClick={() => setTheme('light')}
        title="Light Mode"
        aria-label="Light Mode"
        style={{ borderRadius: '9999px', padding: '6px 10px' }}
      >
        <Sun size={16} />
      </Button>

      {/* Dark Mode Button */}
      <Button
        variant={theme === 'dark' ? 'primary' : 'ghost'}
        size="sm"
        onClick={() => setTheme('dark')}
        title="Dark Mode"
        aria-label="Dark Mode"
        style={{ borderRadius: '9999px', padding: '6px 10px' }}
      >
        <Moon size={16} />
      </Button>

      {/* System Preference Mode Button */}
      <Button
        variant={theme === 'system' ? 'primary' : 'ghost'}
        size="sm"
        onClick={() => setTheme('system')}
        title="System Preference"
        aria-label="System Preference"
        style={{ borderRadius: '9999px', padding: '6px 10px' }}
      >
        <Monitor size={16} />
      </Button>
    </div>
  );
}

