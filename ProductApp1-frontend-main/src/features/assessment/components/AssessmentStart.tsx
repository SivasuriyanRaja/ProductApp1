/**
 * ================================================================
 * COMPONENT: `AssessmentStart`
 * ================================================================
 *
 * PURPOSE:
 * Final pre-start call-to-action card enabling candidate to start active test session.
 *
 * FEATURES IMPLEMENTED:
 * - Environment check verification gate (`isReadyToStart`)
 * - Disabled start button until environment checks pass
 * - Assessment metadata badges (`10 Questions • 30 Mins`)
 * - Test start handler callback trigger (`onStartClick`)
 *
 * PROPS:
 * - `assessment`: `Assessment` object
 * - `environmentStatus`: `EnvironmentCheckStatus` state
 * - `onStartClick`: Click handler starting test timer
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Play, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import type { Assessment, EnvironmentCheckStatus } from '../types/assessment';

interface AssessmentStartProps {
  assessment: Assessment;
  environmentStatus: EnvironmentCheckStatus;
  onStartClick: () => void;
}

export const AssessmentStart = ({
  assessment,
  environmentStatus,
  onStartClick,
}: AssessmentStartProps) => {
  // Flag indicating if candidate environment check passed
  const isReadyToStart = environmentStatus.overallStatus === 'ready';

  return (
    <Card
      glass
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '20px',
        padding: '32px 24px',
      }}
    >
      {/* Icon Badge */}
      <div
        style={{
          padding: '16px',
          borderRadius: '50%',
          backgroundColor: isReadyToStart ? 'rgba(16, 185, 129, 0.15)' : 'var(--primary-subtle)',
          color: isReadyToStart ? 'var(--success)' : 'var(--primary)',
          display: 'flex',
        }}
      >
        {isReadyToStart ? <CheckCircle2 size={36} /> : <Play size={36} />}
      </div>

      {/* Narrative Headline */}
      <div style={{ maxWidth: '500px' }}>
        <h2 style={{ fontSize: '22px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 8px 0' }}>
          Ready to Begin {assessment.title}?
        </h2>
        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
          Once you click <strong>Start Assessment</strong>, the {assessment.durationMinutes}-minute countdown will initiate. You will have {assessment.totalQuestions} questions to answer.
        </p>
      </div>

      {/* Status Warning or Ready Alert Banner */}
      {!isReadyToStart ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 18px',
            backgroundColor: 'rgba(245, 158, 11, 0.12)',
            borderRadius: '10px',
            border: '1px solid rgba(245, 158, 11, 0.3)',
            color: 'var(--warning)',
            fontSize: '13px',
            fontWeight: 600,
          }}
        >
          <AlertCircle size={18} style={{ flexShrink: 0 }} />
          <span>Please run the Environment Check above to enable the Start Assessment button.</span>
        </div>
      ) : (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 18px',
            backgroundColor: 'rgba(16, 185, 129, 0.12)',
            borderRadius: '10px',
            border: '1px solid rgba(16, 185, 129, 0.3)',
            color: 'var(--success)',
            fontSize: '13px',
            fontWeight: 600,
          }}
        >
          <ShieldCheck size={18} style={{ flexShrink: 0 }} />
          <span>Environment verification complete! You are ready to start.</span>
        </div>
      )}

      {/* Summary Badges */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Badge variant="secondary" size="md">
          {assessment.totalQuestions} Questions • {assessment.durationMinutes} Mins
        </Badge>
        <Badge variant="primary" size="md">
          Passing: {assessment.passingScore}%
        </Badge>
      </div>

      {/* Start Button */}
      <Button
        variant="primary"
        size="lg"
        rightIcon={<Play size={20} />}
        disabled={!isReadyToStart}
        onClick={onStartClick}
        style={{ minWidth: '220px', fontSize: '16px', fontWeight: 700 }}
      >
        Start Assessment
      </Button>
    </Card>
  );
};

