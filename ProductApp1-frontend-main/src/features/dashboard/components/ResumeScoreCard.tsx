/**
 * ================================================================
 * COMPONENT: `ResumeScoreCard`
 * ================================================================
 *
 * PURPOSE:
 * Dashboard card displaying candidate AI ATS resume score summary and key improvement areas.
 *
 * FEATURES IMPLEMENTED:
 * - Dynamic score rating display (`85 / 100`)
 * - Status pill badge mapping (`Needs Work` / `Fair` / `Good` / `Excellent`)
 * - List of key ATS resume improvement recommendations
 * - Navigation button trigger (`onViewAnalysisClick` -> `/resume`)
 *
 * PROPS:
 * - `data`: `ResumeScore` data structure
 * - `onViewAnalysisClick`: Button click handler navigating to resume analysis
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { FileCheck, Sparkles, AlertCircle } from 'lucide-react';
import type { ResumeScore } from '../types/dashboard';

interface ResumeScoreCardProps {
  data: ResumeScore;
  onViewAnalysisClick?: () => void;
}

export const ResumeScoreCard = ({ data, onViewAnalysisClick }: ResumeScoreCardProps) => {
  // Returns badge color variant based on ATS score status string
  const getStatusBadgeVariant = (status: ResumeScore['status']) => {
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
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%' }}>
      {/* Header Title & Status Badge */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              padding: '8px',
              borderRadius: '10px',
              backgroundColor: 'rgba(139, 92, 246, 0.15)',
              color: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <FileCheck size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              AI Resume Score
            </h3>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Smart ATS Compatibility
            </span>
          </div>
        </div>

        <Badge variant={getStatusBadgeVariant(data.status)} size="md">
          {data.status}
        </Badge>
      </div>

      {/* Large Gradient Score Display */}
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
        <span
          style={{
            fontSize: '36px',
            fontWeight: 800,
            background: 'var(--accent-gradient)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1,
          }}
        >
          {data.score}
        </span>
        <span style={{ fontSize: '16px', fontWeight: 600, color: 'var(--text-muted)' }}>
          / {data.maxScore}
        </span>
      </div>

      {/* Summary Narrative */}
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
        {data.summary}
      </p>

      {/* Key Improvement Areas List */}
      {data.improvementAreas && data.improvementAreas.length > 0 && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '8px',
            padding: '12px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '10px',
            border: '1px solid var(--border-color)',
          }}
        >
          <span
            style={{
              fontSize: '12px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <AlertCircle size={14} style={{ color: 'var(--warning)' }} />
            Key Improvement Areas
          </span>
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {data.improvementAreas.map((tip, idx) => (
              <li key={idx} style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                {tip}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Action Button */}
      <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
        <Button
          variant="secondary"
          fullWidth
          rightIcon={<Sparkles size={16} />}
          onClick={onViewAnalysisClick}
        >
          View Resume Analysis
        </Button>
      </div>
    </Card>
  );
};

