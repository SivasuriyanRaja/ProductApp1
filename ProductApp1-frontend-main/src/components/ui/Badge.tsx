/**
 * ================================================================
 * COMPONENT: `Badge`
 * ================================================================
 *
 * PURPOSE:
 * Reusable pill badge component for displaying categories, skill verification tags, and status labels.
 *
 * FEATURES IMPLEMENTED:
 * - 6 variant color styles (`primary`, `secondary`, `success`, `warning`, `danger`, `outline`)
 * - 3 size presets (`sm`, `md`, `lg`)
 * - Icon prefix support
 * - Optional removable dismiss button (`removable`, `onRemove`)
 *
 * PROPS:
 * - `variant`: Theme color styling
 * - `size`: Dimensions and text size
 * - `icon`: Prefix icon node
 * - `removable`: Enables dismiss close button
 * - `onRemove`: Click handler for badge removal
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';
import { X } from 'lucide-react';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  icon?: ReactNode;
  removable?: boolean;
  onRemove?: () => void;
}

export const Badge = ({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  removable = false,
  onRemove,
  className,
  style,
  ...props
}: BadgeProps) => {
  // Variant CSS color styles definition table
  const variantStyles: Record<string, React.CSSProperties> = {
    primary: {
      backgroundColor: 'var(--primary-subtle)',
      color: 'var(--primary)',
      border: '1px solid transparent',
    },
    secondary: {
      backgroundColor: 'var(--bg-tertiary)',
      color: 'var(--text-secondary)',
      border: '1px solid var(--border-color)',
    },
    success: {
      backgroundColor: 'rgba(16, 185, 129, 0.12)',
      color: 'var(--success)',
      border: '1px solid rgba(16, 185, 129, 0.25)',
    },
    warning: {
      backgroundColor: 'rgba(245, 158, 11, 0.12)',
      color: 'var(--warning)',
      border: '1px solid rgba(245, 158, 11, 0.25)',
    },
    danger: {
      backgroundColor: 'rgba(239, 68, 68, 0.12)',
      color: 'var(--danger)',
      border: '1px solid rgba(239, 68, 68, 0.25)',
    },
    outline: {
      backgroundColor: 'transparent',
      color: 'var(--text-primary)',
      border: '1px solid var(--border-color)',
    },
  };

  // Size styling configuration table
  const sizeStyles: Record<string, { padding: string; fontSize: string }> = {
    sm: { padding: '2px 8px', fontSize: '11px' },
    md: { padding: '4px 10px', fontSize: '12px' },
    lg: { padding: '6px 14px', fontSize: '14px' },
  };

  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full font-medium transition-all whitespace-nowrap',
        className
      )}
      style={{
        ...variantStyles[variant],
        ...sizeStyles[size],
        lineHeight: 1.3,
        ...style,
      }}
      {...props}
    >
      {/* Optional leading icon */}
      {icon && <span style={{ display: 'inline-flex', alignItems: 'center' }}>{icon}</span>}

      {/* Badge label text */}
      <span>{children}</span>

      {/* Optional dismiss button */}
      {removable && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove?.();
          }}
          aria-label="Remove badge"
          style={{
            background: 'none',
            border: 'none',
            padding: 0,
            marginLeft: '4px',
            cursor: 'pointer',
            color: 'inherit',
            display: 'inline-flex',
            alignItems: 'center',
            opacity: 0.75,
          }}
        >
          <X size={12} />
        </button>
      )}
    </span>
  );
};

