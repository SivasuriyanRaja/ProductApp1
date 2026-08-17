/**
 * ================================================================
 * COMPONENT: `AssessmentTimer`
 * ================================================================
 *
 * PURPOSE:
 * Real-time countdown timer badge component during active test sessions.
 *
 * FEATURES IMPLEMENTED:
 * - 1-second interval countdown ticker (`setInterval`)
 * - Format time string output (`MM:SS`, e.g., `29:59`)
 * - Low-time visual alert state (< 5 minutes remaining: red pulse style + `AlertTriangle`)
 * - Automated `onTimeUp` expiration callback trigger when timer hits `00:00`
 * - Accessible `role="timer"` attribute
 *
 * PROPS:
 * - `remainingSeconds`: Seconds remaining in test attempt
 * - `onTick`: 1-second interval tick handler
 * - `onTimeUp`: Time expiration callback trigger
 * - `isSubmitting`: Boolean flag pausing timer during submit
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useEffect } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';

interface AssessmentTimerProps {
  remainingSeconds: number;
  onTick: () => void;
  onTimeUp: () => void;
  isSubmitting?: boolean;
}

export const AssessmentTimer = ({
  remainingSeconds,
  onTick,
  onTimeUp,
  isSubmitting,
}: AssessmentTimerProps) => {
  // Setup 1-second ticker interval
  useEffect(() => {
    if (isSubmitting || remainingSeconds <= 0) return;

    const timer = setInterval(() => {
      onTick();
    }, 1000);

    return () => clearInterval(timer);
  }, [remainingSeconds, isSubmitting, onTick]);

  // Trigger time expiration callback when timer reaches zero
  useEffect(() => {
    if (remainingSeconds === 0 && !isSubmitting) {
      onTimeUp();
    }
  }, [remainingSeconds, isSubmitting, onTimeUp]);

  // Formats seconds into MM:SS format with padding
  const formatTime = (secs: number) => {
    const minutes = Math.floor(secs / 60);
    const seconds = secs % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  // Flag for low-time warning styling (5 mins or less)
  const isLowTime = remainingSeconds <= 300 && remainingSeconds > 0;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 14px',
        borderRadius: '10px',
        backgroundColor: isLowTime ? 'rgba(239, 68, 68, 0.15)' : 'var(--bg-secondary)',
        border: `1px solid ${isLowTime ? 'var(--danger)' : 'var(--border-color)'}`,
        color: isLowTime ? 'var(--danger)' : 'var(--text-primary)',
        fontSize: '15px',
        fontWeight: 800,
        fontVariantNumeric: 'tabular-nums',
      }}
      role="timer"
      aria-live="polite"
      aria-label={`Time remaining: ${formatTime(remainingSeconds)}`}
    >
      {isLowTime ? (
        <AlertTriangle size={18} className="animate-pulse" style={{ color: 'var(--danger)' }} />
      ) : (
        <Clock size={18} style={{ color: 'var(--primary)' }} />
      )}
      <span>{formatTime(remainingSeconds)}</span>
    </div>
  );
};

