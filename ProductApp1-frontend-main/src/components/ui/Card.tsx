/**
 * ================================================================
 * COMPONENT: `Card`
 * ================================================================
 *
 * PURPOSE:
 * Container component for content cards with glassmorphism support.
 *
 * FEATURES IMPLEMENTED:
 * - Glassmorphism translucent backdrop blur (`glass: true`)
 * - Standard theme card background fallback (`glass: false`)
 * - Theme shadow and border variables
 * - Forwarded ref support (`forwardRef`)
 *
 * USED BY:
 * Dashboard section cards, profile sections, resume panels, assessment views.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { forwardRef, type HTMLAttributes } from 'react';
import { clsx } from 'clsx';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glass?: boolean;
}

export const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, className, glass = false, style, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx('rounded-xl p-6 transition-all', className)}
        style={{
          // Apply glassmorphism or default solid background based on prop
          backgroundColor: glass ? 'var(--glass-bg)' : 'var(--bg-card)',
          backdropFilter: glass ? 'blur(12px)' : 'none',
          WebkitBackdropFilter: glass ? 'blur(12px)' : 'none',
          border: `1px solid ${glass ? 'var(--glass-border)' : 'var(--border-color)'}`,
          boxShadow: 'var(--shadow-md)',
          ...style,
        }}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

