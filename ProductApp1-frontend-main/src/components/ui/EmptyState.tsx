/**
 * ================================================================
 * COMPONENT: `EmptyState`
 * ================================================================
 *
 * PURPOSE:
 * Visual placeholder component rendered when list feeds, search results, or data collections are empty.
 *
 * FEATURES IMPLEMENTED:
 * - Customizable SVG icon (defaults to `FolderOpen`)
 * - Title and description text props
 * - Optional CTA action button slot
 * - Dashed border container styling
 *
 * PROPS:
 * - `icon`: Optional custom SVG icon node
 * - `title`: Main empty state headline
 * - `description`: Sub-text explaining empty state
 * - `action`: Optional button or link node
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';
import { FolderOpen } from 'lucide-react';

export interface EmptyStateProps extends HTMLAttributes<HTMLDivElement> {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export const EmptyState = ({
  icon,
  title,
  description,
  action,
  className,
  style,
  ...props
}: EmptyStateProps) => {
  return (
    <div
      className={clsx('flex flex-col items-center justify-center text-center p-8', className)}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '32px 16px',
        backgroundColor: 'var(--bg-secondary)',
        borderRadius: '12px',
        border: '1px dashed var(--border-color)',
        ...style,
      }}
      {...props}
    >
      {/* Icon Container */}
      <div
        style={{
          padding: '12px',
          borderRadius: '50%',
          backgroundColor: 'var(--bg-tertiary)',
          color: 'var(--text-muted)',
          marginBottom: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {icon || <FolderOpen size={28} />}
      </div>

      {/* Empty State Title */}
      <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-primary)' }}>{title}</h3>

      {/* Subtitle Description */}
      {description && (
        <p
          style={{
            fontSize: '13px',
            color: 'var(--text-muted)',
            marginTop: '4px',
            maxWidth: '320px',
          }}
        >
          {description}
        </p>
      )}

      {/* Action CTA Slot */}
      {action && <div style={{ marginTop: '16px' }}>{action}</div>}
    </div>
  );
};

