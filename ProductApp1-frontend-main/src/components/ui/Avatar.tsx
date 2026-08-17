/**
 * ================================================================
 * COMPONENT: `Avatar`
 * ================================================================
 *
 * PURPOSE:
 * Reusable user avatar image component with image fallback initials and status indicators.
 *
 * FEATURES IMPLEMENTED:
 * - Image load failure fallback to candidate initials (`getInitials`)
 * - 4 predefined sizes (`sm`: 32px, `md`: 44px, `lg`: 64px, `xl`: 96px)
 * - Status dot indicators (`online`, `offline`, `busy`, `idle`)
 * - Rounded circular avatar design
 *
 * PROPS:
 * - `src`: Optional avatar image URL
 * - `name`: Candidate full name (used for initials generation)
 * - `size`: Avatar diameter preset
 * - `status`: Optional online status dot indicator
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useState, type HTMLAttributes } from 'react';
import { clsx } from 'clsx';

export interface AvatarProps extends HTMLAttributes<HTMLDivElement> {
  src?: string;
  alt?: string;
  name?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  status?: 'online' | 'offline' | 'busy' | 'idle';
}

/**
 * Extracts uppercase initials from candidate name string (e.g. "Arjun Sarvesh" -> "AS").
 */
function getInitials(name?: string): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const Avatar = ({
  src,
  alt = 'Avatar',
  name,
  size = 'md',
  status,
  className,
  style,
  ...props
}: AvatarProps) => {
  // Track image loading errors to toggle initials fallback
  const [imageError, setImageError] = useState(false);

  // Size mapping configuration table
  const sizeMap: Record<string, { size: string; fontSize: string; statusSize: string }> = {
    sm: { size: '32px', fontSize: '12px', statusSize: '8px' },
    md: { size: '44px', fontSize: '15px', statusSize: '10px' },
    lg: { size: '64px', fontSize: '20px', statusSize: '14px' },
    xl: { size: '96px', fontSize: '28px', statusSize: '18px' },
  };

  // Status indicator dot color mapping
  const statusColors: Record<string, string> = {
    online: 'var(--success)',
    offline: 'var(--text-muted)',
    busy: 'var(--danger)',
    idle: 'var(--warning)',
  };

  const currentSize = sizeMap[size];

  return (
    <div
      className={clsx('relative inline-flex items-center justify-center flex-shrink-0', className)}
      style={{
        width: currentSize.size,
        height: currentSize.size,
        borderRadius: '50%',
        backgroundColor: 'var(--primary-subtle)',
        color: 'var(--primary)',
        fontWeight: 600,
        fontSize: currentSize.fontSize,
        userSelect: 'none',
        position: 'relative',
        ...style,
      }}
      {...props}
    >
      {/* Render image if src exists and hasn't errored; otherwise render initials */}
      {src && !imageError ? (
        <img
          src={src}
          alt={alt || name || 'User avatar'}
          onError={() => setImageError(true)}
          style={{
            width: '100%',
            height: '100%',
            borderRadius: '50%',
            objectFit: 'cover',
          }}
        />
      ) : (
        <span>{getInitials(name)}</span>
      )}

      {/* Render status dot indicator if status prop is passed */}
      {status && (
        <span
          style={{
            position: 'absolute',
            bottom: '2px',
            right: '2px',
            width: currentSize.statusSize,
            height: currentSize.statusSize,
            borderRadius: '50%',
            backgroundColor: statusColors[status],
            border: '2px solid var(--bg-primary)',
          }}
        />
      )}
    </div>
  );
};

