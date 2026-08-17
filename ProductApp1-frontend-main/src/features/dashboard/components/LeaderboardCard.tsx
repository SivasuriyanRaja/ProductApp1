/**
 * ================================================================
 * COMPONENT: `LeaderboardCard`
 * ================================================================
 *
 * PURPOSE:
 * Dashboard card displaying regional candidate skill assessment rankings across District, State, and National tiers.
 *
 * FEATURES IMPLEMENTED:
 * - Segmented tab selector control (`District`, `State`, `National`)
 * - Ranked state card view displaying rank number (`#12 out of 1,450 candidates`)
 * - Unranked fallback state callout with assessment CTA
 * - Encouraging message narrative
 *
 * STATE:
 * - `activeLevel`: Selected leaderboard scope tab state (`'district' | 'state' | 'national'`)
 *
 * PROPS:
 * - `leaderboards`: Record mapping tier keys to `LeaderboardEntry` objects
 * - `onViewUpcomingTestClick`: Scroll trigger handler
 * - `onViewRankingClick`: Click handler for ranking details view
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Trophy, MapPin, Flag, Globe, Award, Sparkles } from 'lucide-react';
import type { LeaderboardLevel, LeaderboardEntry } from '../types/dashboard';

interface LeaderboardCardProps {
  leaderboards: Record<LeaderboardLevel, LeaderboardEntry>;
  onViewUpcomingTestClick?: () => void;
  onViewRankingClick?: (level: LeaderboardLevel) => void;
}

export const LeaderboardCard = ({
  leaderboards,
  onViewUpcomingTestClick,
  onViewRankingClick,
}: LeaderboardCardProps) => {
  // Local state tracking selected scope level tab
  const [activeLevel, setActiveLevel] = useState<LeaderboardLevel>('district');

  const activeEntry = leaderboards[activeLevel];

  // Tab items configuration
  const tabItems: { id: LeaderboardLevel; label: string; icon: typeof MapPin }[] = [
    { id: 'district', label: 'District', icon: MapPin },
    { id: 'state', label: 'State', icon: Flag },
    { id: 'national', label: 'National', icon: Globe },
  ];

  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%' }}>
      {/* Card Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              padding: '8px',
              borderRadius: '10px',
              backgroundColor: 'rgba(245, 158, 11, 0.15)',
              color: 'var(--warning)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Trophy size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Skill Assessment Leaderboard
            </h3>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Regional & National Standings
            </span>
          </div>
        </div>
      </div>

      {/* Scope Selector Tabs */}
      <div
        role="tablist"
        aria-label="Leaderboard scope selection"
        style={{
          display: 'flex',
          backgroundColor: 'var(--bg-secondary)',
          padding: '4px',
          borderRadius: '10px',
          border: '1px solid var(--border-color)',
          gap: '4px',
        }}
      >
        {tabItems.map((tab) => {
          const IconComp = tab.icon;
          const isActive = activeLevel === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              aria-controls={`tabpanel-${tab.id}`}
              id={`tab-${tab.id}`}
              type="button"
              onClick={() => setActiveLevel(tab.id)}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '8px',
                fontSize: '13px',
                fontWeight: 600,
                cursor: 'pointer',
                border: 'none',
                backgroundColor: isActive ? 'var(--bg-primary)' : 'transparent',
                color: isActive ? 'var(--primary)' : 'var(--text-secondary)',
                boxShadow: isActive ? 'var(--shadow-sm)' : 'none',
                transition: 'all 0.2s ease',
              }}
            >
              <IconComp size={14} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panel Content View */}
      <div
        id={`tabpanel-${activeLevel}`}
        role="tabpanel"
        aria-labelledby={`tab-${activeLevel}`}
        style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}
      >
        {activeEntry.isCompleted && activeEntry.rank ? (
          /* Ranked State View */
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              padding: '16px',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
              flex: 1,
              justifyContent: 'center',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
                {activeLevel === 'district' ? 'District:' : activeLevel === 'state' ? 'State:' : 'Country:'}{' '}
                <strong style={{ color: 'var(--text-primary)' }}>{activeEntry.locationName}</strong>
              </span>

              <Badge variant="warning" size="sm" icon={<Award size={12} />}>
                Verified Rank
              </Badge>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span style={{ fontSize: '14px', color: 'var(--text-muted)' }}>Current Rank:</span>
              <span
                style={{
                  fontSize: '32px',
                  fontWeight: 800,
                  color: 'var(--primary)',
                  lineHeight: 1,
                }}
              >
                #{activeEntry.rank.toLocaleString()}
              </span>
              {activeEntry.totalCandidates && (
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  / {activeEntry.totalCandidates.toLocaleString()} candidates
                </span>
              )}
            </div>

            <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4, margin: 0 }}>
              {activeEntry.encouragingMessage}
            </p>
          </div>
        ) : (
          /* Unranked State View */
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: '12px',
              padding: '24px 16px',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '12px',
              border: '1px dashed var(--border-color)',
              flex: 1,
              justifyContent: 'center',
            }}
          >
            <div
              style={{
                padding: '10px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-subtle)',
                color: 'var(--primary)',
              }}
            >
              <Trophy size={24} />
            </div>

            <div>
              <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 4px 0' }}>
                Your ranking is not available yet
              </h4>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0, maxWidth: '280px' }}>
                Complete your first skill assessment to unlock your District, State, and National rankings.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer Action Button */}
      <div style={{ marginTop: 'auto', paddingTop: '4px' }}>
        {activeEntry.isCompleted ? (
          <Button
            variant="secondary"
            fullWidth
            rightIcon={<Sparkles size={16} />}
            onClick={() => onViewRankingClick?.(activeLevel)}
          >
            View Ranking Details
          </Button>
        ) : (
          <Button
            variant="primary"
            fullWidth
            onClick={onViewUpcomingTestClick}
          >
            View Upcoming Test
          </Button>
        )}
      </div>
    </Card>
  );
};

