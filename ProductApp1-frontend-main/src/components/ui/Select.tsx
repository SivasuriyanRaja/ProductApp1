/**
 * ================================================================
 * COMPONENT: `Select`
 * ================================================================
 *
 * PURPOSE:
 * Form dropdown `<select>` element component with custom chevron icon and label.
 *
 * FEATURES IMPLEMENTED:
 * - Structured option objects list (`SelectOption[]`)
 * - Placeholder support (`placeholder`)
 * - Error message red border highlight
 * - Custom SVG dropdown chevron indicator (`ChevronDown`)
 * - Forwarded ref support (`forwardRef`)
 *
 * PROPS:
 * - `label`: Form select label
 * - `options`: Array of `{ label, value, disabled }` options
 * - `error`: Validation error text
 * - `placeholder`: Default unselected option
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { forwardRef, type SelectHTMLAttributes } from 'react';
import { clsx } from 'clsx';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  label: string;
  value: string | number;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
  error?: string;
  helperText?: string;
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, options, error, helperText, placeholder, className, id, style, ...props }, ref) => {
    const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
        {/* Render Form Label */}
        {label && (
          <label
            htmlFor={selectId}
            style={{
              fontSize: '14px',
              fontWeight: 500,
              color: 'var(--text-secondary)',
            }}
          >
            {label}
          </label>
        )}

        <div style={{ position: 'relative', width: '100%' }}>
          {/* HTML Select Element */}
          <select
            ref={ref}
            id={selectId}
            className={clsx(className)}
            style={{
              padding: '10px 36px 10px 14px',
              fontSize: '14px',
              borderRadius: '8px',
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              border: `1px solid ${error ? 'var(--danger)' : 'var(--border-color)'}`,
              outline: 'none',
              width: '100%',
              boxSizing: 'border-box',
              appearance: 'none',
              cursor: 'pointer',
              transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
              ...style,
            }}
            {...props}
          >
            {/* Render Optional Placeholder */}
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}

            {/* Map Options */}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))}
          </select>

          {/* Absolute Positioned Custom Chevron Icon */}
          <ChevronDown
            size={18}
            style={{
              position: 'absolute',
              right: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
              color: 'var(--text-muted)',
            }}
          />
        </div>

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

Select.displayName = 'Select';

