/**
 * ================================================================
 * COMPONENT: `AssessmentProgress`
 * ================================================================
 *
 * PURPOSE:
 * Top progress bar indicator tracking answered questions ratio during active test session.
 *
 * FEATURES IMPLEMENTED:
 * - Answered vs unanswered question count calculation (`answeredCount / totalQuestions`)
 * - Animated progress bar indicator component (`ProgressBar`)
 *
 * PROPS:
 * - `answeredCount`: Answered questions count
 * - `totalQuestions`: Total questions in test
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { ProgressBar } from '@/components/ui/ProgressBar';

interface AssessmentProgressProps {
  answeredCount: number;
  totalQuestions: number;
}

export const AssessmentProgress = ({
  answeredCount,
  totalQuestions,
}: AssessmentProgressProps) => {
  const percentage = Math.round((answeredCount / totalQuestions) * 100);
  const unansweredCount = totalQuestions - answeredCount;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', width: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
        <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
          Progress: {answeredCount} / {totalQuestions} answered ({percentage}%)
        </span>
        <span style={{ color: 'var(--text-muted)' }}>
          {unansweredCount} unanswered
        </span>
      </div>
      <ProgressBar value={answeredCount} max={totalQuestions} animated color="var(--primary)" />
    </div>
  );
};

