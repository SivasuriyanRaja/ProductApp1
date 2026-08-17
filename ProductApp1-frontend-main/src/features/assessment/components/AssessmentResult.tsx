/**
 * ================================================================
 * COMPONENT: `AssessmentResult`
 * ================================================================
 *
 * PURPOSE:
 * Post-test assessment evaluation scorecard component.
 *
 * FEATURES IMPLEMENTED:
 * - Large score gradient readout (`80 / 100`) with pass/fail badge
 * - Accuracy breakdown cards (`Correct`, `Incorrect`, `Unanswered`)
 * - Overall score progress bar animation
 * - Action buttons for viewing skill analysis, regional rankings, or returning to dashboard
 *
 * PROPS:
 * - `result`: `AssessmentResult` object
 * - Navigation callback triggers (`onViewPerformanceClick`, `onViewRankingClick`, `onBackToDashboardClick`)
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { CheckCircle2, XCircle, HelpCircle, Award, LayoutDashboard, Cpu } from 'lucide-react';
import type { AssessmentResult as AssessmentResultType } from '../types/assessment';

interface AssessmentResultProps {
  result: AssessmentResultType;
  onViewPerformanceClick?: () => void;
  onViewRankingClick?: () => void;
  onBackToDashboardClick?: () => void;
}

export const AssessmentResult = ({
  result,
  onViewPerformanceClick,
  onViewRankingClick,
  onBackToDashboardClick,
}: AssessmentResultProps) => {
  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <SectionHeader
        title="Assessment Results & Evaluation"
        subtitle="Detailed score breakdown and verified skill metrics"
        icon={<Award size={20} />}
        badge={
          <Badge variant={result.passed ? 'success' : 'danger'} size="md" icon={result.passed ? <CheckCircle2 size={12} /> : <XCircle size={12} />}>
            {result.passed ? 'Assessment Passed' : 'Needs Improvement'}
          </Badge>
        }
      />

      {/* Main Score Visualizer Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          padding: '24px',
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: '16px',
          border: '1px solid var(--border-color)',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', minWidth: '130px' }}>
          <span
            style={{
              fontSize: '48px',
              fontWeight: 900,
              background: 'var(--accent-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1,
            }}
          >
            {result.score}
          </span>
          <span style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-muted)' }}>
            / {result.totalMarks}
          </span>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '220px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <span>Overall Score Percentage</span>
            <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{result.percentage}%</span>
          </div>
          <ProgressBar value={result.score} max={result.totalMarks} animated color="var(--primary)" />
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
            Evaluation completed at {result.completedAt}. Your verified skill credentials have been updated.
          </p>
        </div>
      </div>

      {/* Answer Accuracy Breakdown Cards */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '12px',
        }}
      >
        <div
          style={{
            padding: '14px',
            backgroundColor: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <CheckCircle2 size={22} style={{ color: 'var(--success)' }} />
          <div>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Correct</span>
            <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--success)' }}>
              {result.correctCount}
            </span>
          </div>
        </div>

        <div
          style={{
            padding: '14px',
            backgroundColor: 'rgba(239, 68, 68, 0.1)',
            borderRadius: '12px',
            border: '1px solid rgba(239, 68, 68, 0.25)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <XCircle size={22} style={{ color: 'var(--danger)' }} />
          <div>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Incorrect</span>
            <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--danger)' }}>
              {result.incorrectCount}
            </span>
          </div>
        </div>

        <div
          style={{
            padding: '14px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <HelpCircle size={22} style={{ color: 'var(--text-muted)' }} />
          <div>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Unanswered</span>
            <span style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)' }}>
              {result.unansweredCount}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '12px', flexWrap: 'wrap', paddingTop: '8px' }}>
        <Button variant="outline" size="sm" leftIcon={<Cpu size={14} />} onClick={onViewPerformanceClick}>
          View Skill Analysis
        </Button>
        <Button variant="secondary" size="sm" leftIcon={<Award size={14} />} onClick={onViewRankingClick}>
          View District & State Rankings
        </Button>
        <Button variant="primary" size="sm" rightIcon={<LayoutDashboard size={14} />} onClick={onBackToDashboardClick}>
          Return to Dashboard
        </Button>
      </div>
    </Card>
  );
};

