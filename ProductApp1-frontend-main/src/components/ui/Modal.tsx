/**
 * ================================================================
 * COMPONENT: `Modal`
 * ================================================================
 *
 * PURPOSE:
 * Accessible backdrop overlay modal dialog component.
 *
 * FEATURES IMPLEMENTED:
 * - Body scroll locking when open (`document.body.style.overflow = 'hidden'`)
 * - Escape key event listener to close modal (`keydown`)
 * - Backdrop click to close (`onClick={onClose}`) with dialog propagation stop (`e.stopPropagation()`)
 * - Title, description, body scroll area, and sticky footer slot
 * - Configurable container width (`maxWidth`, default 560px)
 *
 * PROPS:
 * - `isOpen`: Boolean modal visibility toggle
 * - `onClose`: Callback trigger when modal is dismissed
 * - `title`: Modal header title
 * - `description`: Modal header sub-text
 * - `children`: Body content slot
 * - `footer`: Action buttons footer slot
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useEffect, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { IconButton } from './IconButton';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  maxWidth?: string;
}

export const Modal = ({
  isOpen,
  onClose,
  title,
  description,
  children,
  footer,
  maxWidth = '560px',
}: ModalProps) => {
  // Manage body scroll locking and Escape key dismiss listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  // Return null if modal is not open
  if (!isOpen) return null;

  return (
    // Translucent Backdrop Overlay
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(4px)',
        WebkitBackdropFilter: 'blur(4px)',
        overflowY: 'auto',
      }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      {/* Modal Dialog Card (stops propagation to backdrop) */}
      <div
        style={{
          backgroundColor: 'var(--bg-primary)',
          color: 'var(--text-primary)',
          borderRadius: '16px',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-lg)',
          width: '100%',
          maxWidth,
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          animation: 'fadeIn 0.2s ease',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div
          style={{
            padding: '20px 24px',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div>
            {title && (
              <h2 style={{ fontSize: '18px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {title}
              </h2>
            )}
            {description && (
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
                {description}
              </p>
            )}
          </div>
          <IconButton icon={<X size={20} />} aria-label="Close modal" onClick={onClose} size="sm" />
        </div>

        {/* Modal Body Content (scrollable) */}
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>{children}</div>

        {/* Modal Footer Slot */}
        {footer && (
          <div
            style={{
              padding: '16px 24px',
              borderTop: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-secondary)',
              display: 'flex',
              justifyContent: 'flex-end',
              gap: '12px',
            }}
          >
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

