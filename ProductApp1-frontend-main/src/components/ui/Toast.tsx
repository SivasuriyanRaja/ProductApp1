/**
 * ================================================================
 * COMPONENT: `Toast`
 * ================================================================
 *
 * PURPOSE:
 * Floating notification alert toast banner component.
 *
 * FEATURES IMPLEMENTED:
 * - Automatic dismiss timer (`duration`, default: 4000ms)
 * - 4 alert notification types (`success`, `error`, `warning`, `info`)
 * - Left border theme color accenting
 * - Accessible `role="alert"` attribute
 * - Manual dismiss close button
 *
 * PROPS:
 * - `message`: Toast notification text
 * - `type`: Alert level styling
 * - `isVisible`: Boolean visibility flag
 * - `onClose`: Dismiss handler callback
 * - `duration`: Auto-dismiss timeout in ms
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useEffect, type ReactNode } from 'react';
import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';
import { IconButton } from './IconButton';

export interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info' | 'warning';
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
}

export const Toast = ({
  message,
  type = 'success',
  isVisible,
  onClose,
  duration = 4000,
}: ToastProps) => {
  // Setup auto-dismiss timeout timer when toast becomes visible
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [isVisible, duration, onClose]);

  if (!isVisible) return null;

  // Icon mapping by alert type
  const icons: Record<string, ReactNode> = {
    success: <CheckCircle2 size={20} color="var(--success)" />,
    error: <XCircle size={20} color="var(--danger)" />,
    warning: <AlertTriangle size={20} color="var(--warning)" />,
    info: <Info size={20} color="var(--primary)" />,
  };

  // Left border accent color mapping
  const borderColors: Record<string, string> = {
    success: 'var(--success)',
    error: 'var(--danger)',
    warning: 'var(--warning)',
    info: 'var(--primary)',
  };

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 1100,
        display: 'flex',
        alignItems: 'center',
        gap: '12px',
        padding: '12px 16px',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        borderRadius: '10px',
        borderLeft: `4px solid ${borderColors[type]}`,
        boxShadow: 'var(--shadow-lg)',
        maxWidth: '400px',
        animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      role="alert"
    >
      <div style={{ display: 'flex', alignItems: 'center' }}>{icons[type]}</div>
      <p style={{ fontSize: '14px', fontWeight: 500, flex: 1, margin: 0 }}>{message}</p>
      <IconButton icon={<X size={16} />} aria-label="Close notification" onClick={onClose} size="sm" />
    </div>
  );
};

