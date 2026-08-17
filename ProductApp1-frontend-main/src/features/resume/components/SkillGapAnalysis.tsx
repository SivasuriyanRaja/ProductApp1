/**
 * ================================================================
 * COMPONENT: `SkillGapAnalysis`
 * ================================================================
 *
 * PURPOSE:
 * Skill gap comparison UI card evaluating candidate skills against target job requirements.
 *
 * FEATURES IMPLEMENTED:
 * - Target role header badge (`Target: Frontend Developer`)
 * - Side-by-side comparison cards (`Matched Skills` vs `Missing Skill Gaps`)
 * - Numbered upskilling sequence recommendations card (`1. Unit Testing`, `2. Docker Basics`, `3. CI/CD Pipelines`)
 *
 * PROPS:
 * - `skillGap`: `SkillGapInfo` object
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Target, CheckCircle2, AlertTriangle, Lightbulb, ArrowRight } from 'lucide-react';
import type { SkillGapInfo } from '../types/resume';

interface SkillGapAnalysisProps {
  skillGap: SkillGapInfo;
}

export const SkillGapAnalysis = ({ skillGap }: SkillGapAnalysisProps) => {
  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <SectionHeader
        title="Skill Gap Analysis"
        subtitle="Automated comparison of your verified skills against industry standard target job roles"
        icon={<Target size={20} />}
        badge={
          <Badge variant="primary" size="md" icon={<Target size={12} />}>
            Target: {skillGap.targetRole}
          </Badge>
        }
      />

      {/* Side by Side Comparison Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
        }}
      >
        {/* 1. Candidate Verified Skills */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Your Resume Skills ({skillGap.candidateSkills.length})
            </h4>
            <Badge variant="success" size="sm" icon={<CheckCircle2 size={12} />}>
              Matched
            </Badge>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {skillGap.matchingSkills.map((skill) => (
              <Badge key={skill} variant="success" size="sm" icon={<CheckCircle2 size={12} />}>
                {skill}
              </Badge>
            ))}
          </div>
        </div>

        {/* 2. Skill Gaps Detected */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            padding: '16px',
            backgroundColor: 'rgba(245, 158, 11, 0.08)',
            borderRadius: '12px',
            border: '1px solid rgba(245, 158, 11, 0.25)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Skill Gaps ({skillGap.missingSkills.length})
            </h4>
            <Badge variant="warning" size="sm" icon={<AlertTriangle size={12} />}>
              Missing
            </Badge>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {skillGap.missingSkills.map((skill) => (
              <Badge key={skill} variant="warning" size="sm" icon={<AlertTriangle size={12} />}>
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {/* Recommended Skills & Learning Path */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
          padding: '16px',
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: '12px',
          border: '1px solid var(--border-color)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Lightbulb size={18} style={{ color: 'var(--warning)' }} />
          <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
            Recommended Upskilling Sequence for {skillGap.targetRole}
          </h4>
        </div>

        <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
          Acquiring these top 3 missing skills will boost your target role candidate match score from 84% to 98%+:
        </p>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '12px',
            marginTop: '4px',
          }}
        >
          {skillGap.recommendedSkills.map((recSkill, index) => (
            <div
              key={recSkill}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 14px',
                backgroundColor: 'var(--bg-card)',
                borderRadius: '8px',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <span
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: 'var(--primary-subtle)',
                  color: 'var(--primary)',
                  fontSize: '12px',
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {index + 1}
              </span>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', flex: 1 }}>
                {recSkill}
              </span>
              <ArrowRight size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

