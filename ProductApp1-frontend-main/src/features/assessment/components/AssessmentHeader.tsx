/**
 * ================================================================
 * COMPONENT: `AssessmentHeader`
 * ================================================================
 *
 * PURPOSE:
 * Top header component for skill assessment landing and instruction views.
 *
 * FEATURES IMPLEMENTED:
 * - Back button navigation handler (`onBackClick`)
 * - Assessment title and verified skill assessment badge
 * - Total question count and time duration indicators
 * - Assessed skill badge pills (`skills`)
 *
 * PROPS:
 * - `assessment`: `Assessment` object
 * - `onBackClick`: Callback handler for back navigation
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ShieldCheck, ArrowLeft, Clock, HelpCircle } from 'lucide-react';
import type { Assessment } from '../types/assessment';

interface AssessmentHeaderProps {
  assessment: Assessment;
  onBackClick?: () => void;
}

export const AssessmentHeader = ({ assessment, onBackClick }: AssessmentHeaderProps) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        padding: '20px 24px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '16px',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-md)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        flexWrap: 'wrap',
      }}
    >
      {/* Back Button & Assessment Title Header */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1, minWidth: '260px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <Button variant="ghost" size="sm" leftIcon={<ArrowLeft size={16} />} onClick={onBackClick}>
            Back
          </Button>
          <h1
            style={{
              fontSize: '20px',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              margin: 0,
            }}
          >
            {assessment.title}
          </h1>
          <Badge variant="primary" size="md" icon={<ShieldCheck size={14} />}>
            Verified Skill Assessment
          </Badge>
        </div>

        {/* Metadata Details (Questions, Duration, Skills) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', marginTop: '2px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <HelpCircle size={15} style={{ color: 'var(--primary)' }} />
            <span>{assessment.totalQuestions} Questions</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <Clock size={15} style={{ color: 'var(--primary)' }} />
            <span>{assessment.durationMinutes} Minutes</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            {assessment.skills.map((skill) => (
              <Badge key={skill} variant="secondary" size="sm">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

