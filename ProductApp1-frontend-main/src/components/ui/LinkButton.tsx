/**
 * ================================================================
 * COMPONENT: `LinkButton`
 * ================================================================
 *
 * PURPOSE:
 * Anchor `<a>` element styled as a button for navigating to external web links.
 *
 * FEATURES IMPLEMENTED:
 * - External link target attributes (`target="_blank"`, `rel="noopener noreferrer"`)
 * - Auto-appended external link SVG icon (`ExternalLink`)
 * - 4 visual theme variants (`primary`, `secondary`, `outline`, `ghost`)
 * - 3 size dimension options (`sm`, `md`, `lg`)
 *
 * PROPS:
 * - `href`: External target URL string
 * - `external`: Enables `_blank` target tab behavior
 * - `icon`: Leading prefix icon node
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';
import { ExternalLink } from 'lucide-react';

export interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  icon?: ReactNode;
  external?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const LinkButton = ({
  href,
  children,
  icon,
  external = true,
  variant = 'outline',
  size = 'sm',
  className,
  style,
  ...props
}: LinkButtonProps) => {
  const baseStyles =
    'inline-flex items-center justify-center rounded-lg font-medium transition-colors no-underline cursor-pointer';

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
      color: 'var(--primary)',
      border: '1px solid transparent',
    },
  };

  const sizeStyles: Record<string, React.CSSProperties> = {
    sm: { padding: '6px 12px', fontSize: '13px' },
    md: { padding: '8px 16px', fontSize: '14px' },
    lg: { padding: '10px 20px', fontSize: '15px' },
  };

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={clsx(baseStyles, className)}
      style={{
        ...variantStyles[variant],
        ...sizeStyles[size],
        gap: '6px',
        textDecoration: 'none',
        ...style,
      }}
      {...props}
    >
      {/* Optional leading icon */}
      {icon && <span style={{ display: 'inline-flex', alignItems: 'center' }}>{icon}</span>}

      {/* Button link label text */}
      <span>{children}</span>

      {/* Trailing external link indicator icon */}
      {external && (
        <ExternalLink size={size === 'sm' ? 12 : 14} style={{ opacity: 0.7, flexShrink: 0 }} />
      )}
    </a>
  );
};

