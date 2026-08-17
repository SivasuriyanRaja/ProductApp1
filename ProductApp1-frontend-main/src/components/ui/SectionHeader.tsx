/**
 * ================================================================
 * COMPONENT: `SectionHeader`
 * ================================================================
 *
 * PURPOSE:
 * Standardized section title header component with optional icon, badge, subtitle, and action button slots.
 *
 * FEATURES IMPLEMENTED:
 * - Title and subtitle typography layout
 * - Icon prefix box (`icon`)
 * - Badge slot beside title (`badge`)
 * - Action button slot on right (`action`)
 *
 * PROPS:
 * - `title`: Section headline
 * - `subtitle`: Optional sub-headline
 * - `icon`: Leading icon element
 * - `action`: Right-aligned CTA element
 * - `badge`: Title badge pill
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

export interface SectionHeaderProps extends HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
  badge?: ReactNode;
}

export const SectionHeader = ({
  title,
  subtitle,
  icon,
  action,
  badge,
  className,
  style,
  ...props
}: SectionHeaderProps) => {
  return (
    <div
      className={clsx('flex flex-wrap items-center justify-between gap-3 mb-4', className)}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: '12px',
        marginBottom: '20px',
        ...style,
      }}
      {...props}
    >
      {/* Title & Icon Header Group */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Leading Icon Box */}
        {icon && (
          <div
            style={{
              padding: '8px',
              borderRadius: '8px',
              backgroundColor: 'var(--primary-subtle)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {icon}
          </div>
        )}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h2
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: 'var(--text-primary)',
                letterSpacing: '-0.01em',
              }}
            >
              {title}
            </h2>
            {/* Optional Title Badge */}
            {badge}
          </div>
          {/* Optional Subtitle */}
          {subtitle && (
            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', marginTop: '2px' }}>
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Right Action Button Slot */}
      {action && <div>{action}</div>}
    </div>
  );
};

