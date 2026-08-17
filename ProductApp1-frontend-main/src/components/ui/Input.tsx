/**
 * ================================================================
 * COMPONENT: `Input`
 * ================================================================
 *
 * PURPOSE:
 * Standardized form text input field component.
 *
 * FEATURES IMPLEMENTED:
 * - Label title mapping with auto-generated HTML `id` (`htmlFor`)
 * - Error state red border highlight and error text message slot
 * - Helper sub-text guidance slot
 * - Forwarded ref support (`forwardRef`)
 *
 * PROPS:
 * - `label`: Form field label string
 * - `error`: Error message text (renders in red)
 * - `helperText`: Sub-label explanatory text
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { forwardRef, type InputHTMLAttributes } from 'react';
import { clsx } from 'clsx';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, className, id, style, ...props }, ref) => {
    // Generate unique input ID for accessibility if not provided
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
        {/* Render label header if provided */}
        {label && (
          <label
            htmlFor={inputId}
            style={{
              fontSize: '14px',
              fontWeight: 500,
              color: 'var(--text-secondary)',
            }}
          >
            {label}
          </label>
        )}

        {/* Input text element */}
        <input
          ref={ref}
          id={inputId}
          className={clsx(className)}
          style={{
            padding: '10px 14px',
            fontSize: '14px',
            borderRadius: '8px',
            backgroundColor: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            border: `1px solid ${error ? 'var(--danger)' : 'var(--border-color)'}`,
            outline: 'none',
            width: '100%',
            boxSizing: 'border-box',
            transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
            ...style,
          }}
          {...props}
        />

        {/* Render validation error or helper sub-text */}
        {error ? (
          <span style={{ fontSize: '12px', color: 'var(--danger)' }}>{error}</span>
        ) : helperText ? (
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{helperText}</span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';

