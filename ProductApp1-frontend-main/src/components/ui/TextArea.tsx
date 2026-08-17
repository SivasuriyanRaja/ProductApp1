/**
 * ================================================================
 * COMPONENT: `TextArea`
 * ================================================================
 *
 * PURPOSE:
 * Form multi-line `<textarea>` component for candidate bios, descriptions, and experience notes.
 *
 * FEATURES IMPLEMENTED:
 * - Label text mapping (`label`)
 * - Error message red border highlight (`error`)
 * - Helper text guidance slot (`helperText`)
 * - Vertical resizable input box (`resize: 'vertical'`)
 * - Forwarded ref support (`forwardRef`)
 *
 * PROPS:
 * - `label`: Form label string
 * - `rows`: Initial text rows count (default: 4)
 * - `error`: Error message text
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { clsx } from 'clsx';

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, helperText, className, id, style, rows = 4, ...props }, ref) => {
    const areaId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
        {/* Render Form Label */}
        {label && (
          <label
            htmlFor={areaId}
            style={{
              fontSize: '14px',
              fontWeight: 500,
              color: 'var(--text-secondary)',
            }}
          >
            {label}
          </label>
        )}

        {/* Textarea Element */}
        <textarea
          ref={ref}
          id={areaId}
          rows={rows}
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
            resize: 'vertical',
            fontFamily: 'inherit',
            transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
            ...style,
          }}
          {...props}
        />

        {/* Validation error or helper text */}
        {error ? (
          <span style={{ fontSize: '12px', color: 'var(--danger)' }}>{error}</span>
        ) : helperText ? (
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{helperText}</span>
        ) : null}
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';

