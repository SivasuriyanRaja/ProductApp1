/**
 * ================================================================
 * COMPONENT: `AssessmentOverview`
 * ================================================================
 *
 * PURPOSE:
 * Skill assessment details overview card displaying duration, question count, passing score, and target job roles.
 *
 * FEATURES IMPLEMENTED:
 * - Assessment description narrative block
 * - 4-item metrics summary grid (`Time Allowed`, `Questions`, `Total Marks`, `Passing Benchmark`)
 * - Target job roles badge list (`targetRoles`)
 * - Scheduled availability timestamp card
 *
 * PROPS:
 * - `assessment`: `Assessment` object
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Trophy, Clock, FileQuestion, Target, Calendar, Award, Briefcase } from 'lucide-react';
import type { Assessment } from '../types/assessment';

interface AssessmentOverviewProps {
  assessment: Assessment;
}

export const AssessmentOverview = ({ assessment }: AssessmentOverviewProps) => {
  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Section Header */}
      <SectionHeader
        title="Assessment Overview"
        subtitle="Evaluation details, skill breakdown, and target role criteria"
        icon={<Trophy size={20} />}
      />

      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.6 }}>
        {assessment.description}
      </p>

      {/* Metrics Summary Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '12px',
        }}
      >
        {/* Time Duration Metric */}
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
          <div style={{ padding: '8px', borderRadius: '8px', backgroundColor: 'var(--primary-subtle)', color: 'var(--primary)' }}>
            <Clock size={20} />
          </div>
          <div>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Time Allowed</span>
            <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
              {assessment.durationMinutes} Mins
            </span>
          </div>
        </div>

        {/* Total Questions Metric */}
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
          <div style={{ padding: '8px', borderRadius: '8px', backgroundColor: 'var(--primary-subtle)', color: 'var(--primary)' }}>
            <FileQuestion size={20} />
          </div>
          <div>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Questions</span>
            <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
              {assessment.totalQuestions} Questions
            </span>
          </div>
        </div>

        {/* Total Marks Metric */}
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
          <div style={{ padding: '8px', borderRadius: '8px', backgroundColor: 'var(--primary-subtle)', color: 'var(--primary)' }}>
            <Award size={20} />
          </div>
          <div>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Total Marks</span>
            <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
              {assessment.totalMarks} Marks
            </span>
          </div>
        </div>

        {/* Passing Benchmark Metric */}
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
          <div style={{ padding: '8px', borderRadius: '8px', backgroundColor: 'rgba(16, 185, 129, 0.15)', color: 'var(--success)' }}>
            <Target size={20} />
          </div>
          <div>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Passing Benchmark</span>
            <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
              {assessment.passingScore}%
            </span>
          </div>
        </div>
      </div>

      {/* Target Job Roles & Scheduled Availability Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
        }}
      >
        <div
          style={{
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Briefcase size={18} style={{ color: 'var(--primary)' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Target Job Roles
            </h4>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {assessment.targetRoles.map((role) => (
              <Badge key={role} variant="secondary" size="sm">
                {role}
              </Badge>
            ))}
          </div>
        </div>

        <div
          style={{
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Calendar size={18} style={{ color: 'var(--primary)' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Scheduled Availability
            </h4>
          </div>
          <p style={{ fontSize: '13px', color: 'var(--text-primary)', margin: 0, fontWeight: 600 }}>
            {assessment.scheduledDate} at {assessment.scheduledTime}
          </p>
        </div>
      </div>
    </Card>
  );
};

