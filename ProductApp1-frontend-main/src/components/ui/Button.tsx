/**
 * ================================================================
 * COMPONENT: `Button`
 * ================================================================
 *
 * PURPOSE:
 * Universal interactive button primitive component.
 *
 * FEATURES IMPLEMENTED:
 * - 5 visual variants (`primary`, `secondary`, `outline`, `ghost`, `danger`)
 * - 3 size presets (`sm`, `md`, `lg`)
 * - Loading spinner indicator state (`isLoading`)
 * - Full-width layout option (`fullWidth`)
 * - Left/Right icon prefix and suffix slots (`leftIcon`, `rightIcon`)
 * - Forwarded ref support (`forwardRef`)
 *
 * PROPS:
 * - `variant`: Visual button styling theme
 * - `size`: Dimensions and typography size
 * - `isLoading`: Disables button and displays processing state
 * - `leftIcon`: Leading icon node
 * - `rightIcon`: Trailing icon node
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      className,
      variant = 'primary',
      size = 'md',
      isLoading = false,
      fullWidth = false,
      leftIcon,
      rightIcon,
      disabled,
      style,
      ...props
    },
    ref
  ) => {
    // Base layout and interaction CSS classes
    const baseStyles =
      'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer';

    // Variant style definitions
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
        color: 'var(--text-primary)',
        border: '1px solid transparent',
      },
      danger: {
        backgroundColor: 'var(--danger)',
        color: '#ffffff',
        border: '1px solid transparent',
      },
    };

    // Size style configuration
    const sizeStyles: Record<string, React.CSSProperties> = {
      sm: { padding: '6px 12px', fontSize: '13px' },
      md: { padding: '10px 18px', fontSize: '14px' },
      lg: { padding: '12px 24px', fontSize: '16px' },
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={clsx(baseStyles, className)}
        style={{
          width: fullWidth ? '100%' : undefined,
          ...variantStyles[variant],
          ...sizeStyles[size],
          ...style,
        }}
        {...props}
      >
        {/* Render loading state or left icon */}
        {isLoading ? (
          <span style={{ marginRight: '8px', display: 'inline-flex', alignItems: 'center' }}>
            Processing...
          </span>
        ) : leftIcon ? (
          <span style={{ marginRight: '8px', display: 'inline-flex', alignItems: 'center' }}>
            {leftIcon}
          </span>
        ) : null}

        {/* Button label text */}
        {children}

        {/* Render right icon if present and not loading */}
        {rightIcon && !isLoading ? (
          <span style={{ marginLeft: '8px', display: 'inline-flex', alignItems: 'center' }}>
            {rightIcon}
          </span>
        ) : null}
      </button>
    );
  }
);

Button.displayName = 'Button';

