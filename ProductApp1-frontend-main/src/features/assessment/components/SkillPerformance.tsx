/**
 * ================================================================
 * COMPONENT: `SkillPerformance`
 * ================================================================
 *
 * PURPOSE:
 * Skill competency breakdown cards component for post-test assessment results.
 *
 * FEATURES IMPLEMENTED:
 * - Skill-by-skill progress bar visualizer
 * - Performance level rating pills (`Needs Improvement` / `Good` / `Strong` / `Excellent`)
 * - Correct answer ratio readout (`3 / 4 correct`)
 *
 * PROPS:
 * - `skillResults`: List of `SkillResult` items
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Cpu } from 'lucide-react';
import type { SkillResult } from '../types/assessment';

interface SkillPerformanceProps {
  skillResults: SkillResult[];
}

export const SkillPerformance = ({ skillResults }: SkillPerformanceProps) => {
  // Returns badge color variant based on performance level string
  const getBadgeVariant = (level: SkillResult['performanceLevel']) => {
    switch (level) {
      case 'Excellent':
        return 'success';
      case 'Strong':
        return 'primary';
      case 'Good':
        return 'warning';
      case 'Needs Improvement':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <SectionHeader
        title="Skill Performance Analysis"
        subtitle="Individual competency ratings evaluated across test question domains"
        icon={<Cpu size={20} />}
      />

      {/* Skill Breakdown Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px',
        }}
      >
        {skillResults.map((item) => (
          <div
            key={item.skill}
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
              <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                {item.skill}
              </span>
              <Badge variant={getBadgeVariant(item.performanceLevel)} size="sm">
                {item.performanceLevel}
              </Badge>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
              <span style={{ fontSize: '24px', fontWeight: 800, color: 'var(--text-primary)' }}>
                {item.percentage}%
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                ({item.correctAnswers} / {item.totalQuestions} correct)
              </span>
            </div>

            <ProgressBar value={item.percentage} max={100} animated color="var(--primary)" />
          </div>
        ))}
      </div>
    </Card>
  );
};

