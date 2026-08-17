/**
 * ================================================================
 * COMPONENT: `RankingSummary`
 * ================================================================
 *
 * PURPOSE:
 * Geographic candidate ranking summary cards (`District`, `State`, `National`).
 *
 * FEATURES IMPLEMENTED:
 * - 3-tier regional ranking grid view
 * - Rank number display (`#12 out of 1,450 candidates`)
 * - Percentile score highlight (`Top 99.1% percentile score`)
 * - Encouraging message callout narrative
 *
 * PROPS:
 * - `rankings`: Record mapping level keys to `LeaderboardResult` objects
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Trophy, MapPin, Building, Flag, Sparkles } from 'lucide-react';
import type { LeaderboardResult } from '../types/assessment';

interface RankingSummaryProps {
  rankings: Record<string, LeaderboardResult>;
}

export const RankingSummary = ({ rankings }: RankingSummaryProps) => {
  // Configured geographic scope levels
  const levels = [
    {
      key: 'district',
      label: 'District Level',
      icon: MapPin,
      color: 'var(--primary)',
      data: rankings.district,
    },
    {
      key: 'state',
      label: 'State Level',
      icon: Building,
      color: 'var(--accent)',
      data: rankings.state,
    },
    {
      key: 'national',
      label: 'National Level',
      icon: Flag,
      color: 'var(--warning)',
      data: rankings.national,
    },
  ];

  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <SectionHeader
        title="Candidate Ranking Summary"
        subtitle="Geographic leaderboard positioning based on your assessment performance"
        icon={<Trophy size={20} />}
        badge={
          <Badge variant="primary" size="md" icon={<Sparkles size={12} />}>
            Sample Ranking Preview
          </Badge>
        }
      />

      {/* 3-Tier Regional Ranking Cards Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
        }}
      >
        {levels.map((lvl) => {
          const IconComponent = lvl.icon;
          const r = lvl.data;
          if (!r) return null;

          return (
            <div
              key={lvl.key}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '20px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '14px',
                border: '1px solid var(--border-color)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <IconComponent size={18} style={{ color: lvl.color }} />
                  <span style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {lvl.label}
                  </span>
                </div>
                <Badge variant="secondary" size="sm">
                  {r.locationName}
                </Badge>
              </div>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', marginTop: '4px' }}>
                <span
                  style={{
                    fontSize: '36px',
                    fontWeight: 900,
                    color: lvl.color,
                    lineHeight: 1,
                  }}
                >
                  #{r.rank}
                </span>
                <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
                  out of {r.totalCandidates.toLocaleString()}
                </span>
              </div>

              <div style={{ fontSize: '12px', color: 'var(--success)', fontWeight: 600 }}>
                Top {r.percentile}% percentile score
              </div>

              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
                {r.message}
              </p>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

