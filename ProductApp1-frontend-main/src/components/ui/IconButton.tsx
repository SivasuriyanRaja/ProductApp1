/**
 * ================================================================
 * COMPONENT: `IconButton`
 * ================================================================
 *
 * PURPOSE:
 * Compact square/circular button component optimized for displaying single icons.
 *
 * FEATURES IMPLEMENTED:
 * - Mandatory accessibility `aria-label` requirement
 * - 5 visual variant themes (`primary`, `secondary`, `outline`, `ghost`, `danger`)
 * - 3 size dimension presets (`sm`: 32px, `md`: 40px, `lg`: 48px)
 * - Forwarded ref support (`forwardRef`)
 *
 * PROPS:
 * - `icon`: SVG icon node to render inside button
 * - `aria-label`: Mandatory screen-reader label
 * - `variant`: Theme color styling
 * - `size`: Dimensions preset
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { clsx } from 'clsx';

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: ReactNode;
  'aria-label': string;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      icon,
      'aria-label': ariaLabel,
      className,
      variant = 'ghost',
      size = 'md',
      style,
      disabled,
      ...props
    },
    ref
  ) => {
    // Base layout styles for icon centering
    const baseStyles =
      'inline-flex items-center justify-center rounded-lg transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

    // Variant style map
    const variantStyles: Record<string, React.CSSProperties> = {
      primary: {
        backgroundColor: 'var(--primary)',
        color: 'var(--primary-foreground)',
        border: '1px solid transparent',
      },
      secondary: {
        backgroundColor: 'var(--bg-tertiary)',
        color: 'var(--text-primary)',
        border: '1px solid var(--border-color)',
      },
      outline: {
        backgroundColor: 'transparent',
        color: 'var(--text-primary)',
        border: '1px solid var(--border-color)',
      },
      ghost: {
        backgroundColor: 'transparent',
        color: 'var(--text-secondary)',
        border: '1px solid transparent',
      },
      danger: {
        backgroundColor: 'var(--danger)',
        color: '#ffffff',
        border: '1px solid transparent',
      },
    };

    // Square dimensions mapping
    const sizeDimensions: Record<string, { width: string; height: string; fontSize: string }> = {
      sm: { width: '32px', height: '32px', fontSize: '16px' },
      md: { width: '40px', height: '40px', fontSize: '20px' },
      lg: { width: '48px', height: '48px', fontSize: '24px' },
    };

    return (
      <button
        ref={ref}
        aria-label={ariaLabel}
        disabled={disabled}
        className={clsx(baseStyles, className)}
        style={{
          ...variantStyles[variant],
          ...sizeDimensions[size],
          padding: 0,
          boxSizing: 'border-box',
          ...style,
        }}
        {...props}
      >
        {/* Render icon node */}
        {icon}
      </button>
    );
  }
);

IconButton.displayName = 'IconButton';

