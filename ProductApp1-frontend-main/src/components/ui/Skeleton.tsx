/**
 * ================================================================
 * COMPONENT: `Skeleton`
 * ================================================================
 *
 * PURPOSE:
 * Pulse-animated placeholder element for displaying asynchronous loading states.
 *
 * FEATURES IMPLEMENTED:
 * - Pulse animation class (`animate-pulse`)
 * - Configurable width, height, and border radius
 * - Theme background variable integration
 *
 * PROPS:
 * - `width`: Container width (default: '100%')
 * - `height`: Container height (default: '20px')
 * - `borderRadius`: Rounded corners radius (default: '6px')
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { HTMLAttributes } from 'react';
import { clsx } from 'clsx';

export interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  width?: string | number;
  height?: string | number;
  borderRadius?: string | number;
}

export const Skeleton = ({
  width = '100%',
  height = '20px',
  borderRadius = '6px',
  className,
  style,
  ...props
}: SkeletonProps) => {
  return (
    <div
      className={clsx('animate-pulse', className)}
      style={{
        width,
        height,
        borderRadius,
        backgroundColor: 'var(--bg-tertiary)',
        opacity: 0.7,
        ...style,
      }}
      {...props}
    />
  );
};

