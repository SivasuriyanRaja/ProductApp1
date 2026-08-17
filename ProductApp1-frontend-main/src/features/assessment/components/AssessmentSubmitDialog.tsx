/**
 * ================================================================
 * COMPONENT: `AssessmentSubmitDialog`
 * ================================================================
 *
 * PURPOSE:
 * Confirmation modal popup dialog displayed before final assessment submission.
 *
 * FEATURES IMPLEMENTED:
 * - Summary box displaying answered vs unanswered question counts
 * - Warning alert pill if unanswered questions exist
 * - "Continue Test" modal dismiss button (`onCancel`)
 * - "Submit Assessment" final submission trigger button (`onConfirmSubmit`)
 *
 * PROPS:
 * - `isOpen`: Boolean modal visibility flag
 * - `answeredCount`: Total answered questions count
 * - `unansweredCount`: Total unanswered questions count
 * - `totalQuestions`: Total questions in test
 * - `onCancel`: Modal close handler
 * - `onConfirmSubmit`: Submission handler
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { AlertTriangle, Send } from 'lucide-react';

interface AssessmentSubmitDialogProps {
  isOpen: boolean;
  answeredCount: number;
  unansweredCount: number;
  totalQuestions: number;
  onCancel: () => void;
  onConfirmSubmit: () => void;
}

export const AssessmentSubmitDialog = ({
  isOpen,
  answeredCount,
  unansweredCount,
  totalQuestions,
  onCancel,
  onConfirmSubmit,
}: AssessmentSubmitDialogProps) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title="Submit Assessment Confirmation"
      description="Review your question completion before final submission."
      footer={
        <>
          <Button variant="outline" onClick={onCancel}>
            Continue Test
          </Button>
          <Button variant="primary" rightIcon={<Send size={16} />} onClick={onConfirmSubmit}>
            Submit Assessment
          </Button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Warning Alert Banner */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '12px',
            padding: '14px 16px',
            backgroundColor: unansweredCount > 0 ? 'rgba(245, 158, 11, 0.12)' : 'rgba(16, 185, 129, 0.12)',
            borderRadius: '10px',
            border: `1px solid ${unansweredCount > 0 ? 'rgba(245, 158, 11, 0.3)' : 'rgba(16, 185, 129, 0.3)'}`,
          }}
        >
          <AlertTriangle
            size={20}
            style={{ color: unansweredCount > 0 ? 'var(--warning)' : 'var(--success)', flexShrink: 0, marginTop: '2px' }}
          />
          <div style={{ fontSize: '13px', lineHeight: 1.5, color: 'var(--text-primary)' }}>
            <strong>Are you sure you want to submit your answers?</strong>
            <p style={{ margin: '4px 0 0 0', color: 'var(--text-secondary)' }}>
              Once submitted, your assessment score will be evaluated immediately and you will not be able to modify your choices.
            </p>
          </div>
        </div>

        {/* Answer Summary Card */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '12px',
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Answered Questions</span>
            <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--success)' }}>
              {answeredCount} / {totalQuestions}
            </span>
          </div>

          <div>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Unanswered Questions</span>
            <span style={{ fontSize: '16px', fontWeight: 800, color: unansweredCount > 0 ? 'var(--warning)' : 'var(--text-muted)' }}>
              {unansweredCount}
            </span>
          </div>
        </div>

        {/* Unanswered Warning Badge */}
        {unansweredCount > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Badge variant="warning" size="sm">
              Warning: {unansweredCount} unanswered {unansweredCount === 1 ? 'question' : 'questions'} will receive 0 marks.
            </Badge>
          </div>
        )}
      </div>
    </Modal>
  );
};

