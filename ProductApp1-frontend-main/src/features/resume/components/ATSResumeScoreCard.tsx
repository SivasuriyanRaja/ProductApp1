/**
 * ================================================================
 * COMPONENT: `ATSResumeScoreCard`
 * ================================================================
 *
 * PURPOSE:
 * Scorecard component presenting ATS compatibility score (e.g. `87 / 100`) and keyword feedback.
 *
 * FEATURES IMPLEMENTED:
 * - Large score visualizer (`87 / 100`) with rating badge pill (`Good`, `Excellent`, `Fair`, `Needs Work`)
 * - ATS evaluation summary text
 * - Resume Strengths list card (`CheckCircle2` icon)
 * - Areas to Improve list card (`AlertCircle` icon)
 *
 * PROPS:
 * - `data`: `ATSScoreBreakdown` object
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FileCheck, CheckCircle2, AlertCircle } from 'lucide-react';
import type { ATSScoreBreakdown } from '../types/resume';

interface ATSResumeScoreCardProps {
  data: ATSScoreBreakdown;
}

export const ATSResumeScoreCard = ({ data }: ATSResumeScoreCardProps) => {
  // Returns badge color variant based on status string
  const getStatusVariant = (status: ATSScoreBreakdown['status']) => {
    switch (status) {
      case 'Excellent':
        return 'success';
      case 'Good':
        return 'primary';
      case 'Fair':
        return 'warning';
      case 'Needs Work':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <SectionHeader
        title="ATS Score Preview"
        subtitle="Automated Applicant Tracking System compatibility evaluation score"
        icon={<FileCheck size={20} />}
        badge={
          <Badge variant={getStatusVariant(data.status)} size="md">
            Status: {data.status}
          </Badge>
        }
      />

      {/* Main Score Visualizer Banner */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          padding: '20px',
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: '14px',
          border: '1px solid var(--border-color)',
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px', minWidth: '120px' }}>
          <span
            style={{
              fontSize: '44px',
              fontWeight: 900,
              background: 'var(--accent-gradient)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 1,
            }}
          >
            {data.score}
          </span>
          <span style={{ fontSize: '18px', fontWeight: 600, color: 'var(--text-muted)' }}>
            / {data.maxScore}
          </span>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '8px', minWidth: '220px' }}>
          <ProgressBar value={data.score} max={data.maxScore} animated color="var(--primary)" />
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
            {data.summary}
          </p>
        </div>
      </div>

      {/* Strengths & Improvement Areas Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
        }}
      >
        {/* Strengths List Card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '16px',
            backgroundColor: 'rgba(16, 185, 129, 0.08)',
            borderRadius: '12px',
            border: '1px solid rgba(16, 185, 129, 0.2)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} style={{ color: 'var(--success)' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Resume Strengths
            </h4>
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {data.strengths.map((item: string, idx: number) => (
              <li key={idx} style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Improvement Areas List Card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '16px',
            backgroundColor: 'rgba(245, 158, 11, 0.08)',
            borderRadius: '12px',
            border: '1px solid rgba(245, 158, 11, 0.2)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <AlertCircle size={18} style={{ color: 'var(--warning)' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Areas to Improve
            </h4>
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {data.improvementAreas.map((item: string, idx: number) => (
              <li key={idx} style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
};

