/**
 * ================================================================
 * COMPONENT: `ProgressBar`
 * ================================================================
 *
 * PURPOSE:
 * Animated progress indicator bar component for displaying completion percentages.
 *
 * FEATURES IMPLEMENTED:
 * - Clamped percentage calculation (`0-100%`)
 * - Optional label and percentage counter header
 * - 3 size heights (`sm`: 6px, `md`: 10px, `lg`: 16px)
 * - Custom bar color styling (`color`)
 * - CSS transition animation toggle (`animated`)
 * - Accessible `role="progressbar"` attributes
 *
 * PROPS:
 * - `value`: Current progress value
 * - `max`: Maximum progress value (defaults to 100)
 * - `showLabel`: Display percentage text label
 * - `size`: Progress bar height preset
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';

export interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  showLabel?: boolean;
  label?: string;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  animated?: boolean;
}

export const ProgressBar = ({
  value,
  max = 100,
  showLabel = false,
  label,
  size = 'md',
  color = 'var(--primary)',
  animated = true,
  className,
  style,
  ...props
}: ProgressBarProps) => {
  // Clamp percentage between 0 and 100
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const heightMap: Record<string, string> = {
    sm: '6px',
    md: '10px',
    lg: '16px',
  };

  return (
    <div
      className={clsx('w-full', className)}
      style={{ display: 'flex', flexDirection: 'column', gap: '6px', ...style }}
      {...props}
    >
      {/* Optional Label and Percentage Indicator Header */}
      {(showLabel || label) && (
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '13px',
            fontWeight: 500,
            color: 'var(--text-secondary)',
          }}
        >
          <span>{label || 'Progress'}</span>
          <span>{percentage}%</span>
        </div>
      )}

      {/* Track Container */}
      <div
        style={{
          width: '100%',
          height: heightMap[size],
          backgroundColor: 'var(--bg-tertiary)',
          borderRadius: '999px',
          overflow: 'hidden',
          border: '1px solid var(--border-color)',
        }}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {/* Animated Bar Fill */}
        <div
          style={{
            width: `${percentage}%`,
            height: '100%',
            backgroundColor: color,
            borderRadius: '999px',
            transition: animated ? 'width 0.5s cubic-bezier(0.4, 0, 0.2, 1)' : 'none',
          }}
        />
      </div>
    </div>
  );
};

