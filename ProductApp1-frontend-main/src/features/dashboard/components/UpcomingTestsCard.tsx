/**
 * ================================================================
 * COMPONENT: `UpcomingTestsCard`
 * ================================================================
 *
 * PURPOSE:
 * Dashboard card highlighting scheduled upcoming skill assessment tests.
 *
 * FEATURES IMPLEMENTED:
 * - Test title, date, time, and status badge display
 * - Assessed skill badges list (`skillsCovered`)
 * - Motivational ranking message callout box (`Trophy`)
 * - CTA button navigating to `/assessment` page (`onPrepareClick`)
 *
 * PROPS:
 * - `test`: `UpcomingTest` object
 * - `onPrepareClick`: Click handler navigating to assessment module
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Flame, Calendar, Clock, Trophy, ArrowRight } from 'lucide-react';
import type { UpcomingTest } from '../types/dashboard';

interface UpcomingTestsCardProps {
  test: UpcomingTest;
  onPrepareClick?: () => void;
}

export const UpcomingTestsCard = ({ test, onPrepareClick }: UpcomingTestsCardProps) => {
  return (
    <Card
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        background: 'linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(139, 92, 246, 0.08) 100%)',
        border: '1px solid var(--primary-subtle)',
        height: '100%',
      }}
    >
      {/* Header Badges */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Badge variant="danger" size="md" icon={<Flame size={14} />}>
            Upcoming Assessment
          </Badge>
        </div>

        <Badge variant="primary" size="sm">
          {test.status}
        </Badge>
      </div>

      {/* Test Title & Date/Time Details */}
      <div>
        <h3 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', margin: '0 0 6px 0' }}>
          {test.title}
        </h3>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', marginTop: '6px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <Calendar size={15} style={{ color: 'var(--primary)' }} />
            <span>{test.date}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <Clock size={15} style={{ color: 'var(--primary)' }} />
            <span>{test.time}</span>
          </div>
        </div>
      </div>

      {/* Skills Covered Badges */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
          Skills Assessed:
        </span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {test.skillsCovered.map((skill) => (
            <Badge key={skill} variant="secondary" size="sm">
              {skill}
            </Badge>
          ))}
        </div>
      </div>

      {/* Motivational Note Callout Box */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px',
          padding: '12px',
          borderRadius: '10px',
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-color)',
        }}
      >
        <Trophy size={18} style={{ color: 'var(--warning)', flexShrink: 0, marginTop: '2px' }} />
        <p style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4, margin: 0 }}>
          {test.importanceMessage}
        </p>
      </div>

      {/* Prepare Now Button */}
      <div style={{ marginTop: 'auto', paddingTop: '4px' }}>
        <Button
          variant="primary"
          fullWidth
          rightIcon={<ArrowRight size={16} />}
          onClick={onPrepareClick}
        >
          Prepare Now
        </Button>
      </div>
    </Card>
  );
};

