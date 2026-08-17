/**
 * ================================================================
 * COMPONENT: `ProfileCompletionCard`
 * ================================================================
 *
 * PURPOSE:
 * Dashboard card displaying candidate profile readiness completion percentage.
 *
 * FEATURES IMPLEMENTED:
 * - Dynamic percentage display badge (`percentage%`)
 * - Color-coded progress bar (`var(--primary)` or `var(--success)` at 100%)
 * - Dynamic subtext encouraging candidate to complete profile fields
 * - Button routing to `/profile` screen
 *
 * PROPS:
 * - `percentage`: Calculated completion percentage (0 - 100)
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Link } from '@tanstack/react-router';
import { UserCheck, ArrowRight, ShieldCheck } from 'lucide-react';

interface ProfileCompletionCardProps {
  percentage: number;
}

export const ProfileCompletionCard = ({ percentage }: ProfileCompletionCardProps) => {
  const isComplete = percentage >= 100;

  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%' }}>
      {/* Header Title & Badge */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              padding: '8px',
              borderRadius: '10px',
              backgroundColor: 'var(--primary-subtle)',
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <UserCheck size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Profile Completion
            </h3>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Job Recruiter Visibility
            </span>
          </div>
        </div>

        {/* Completion Percentage Badge */}
        <Badge variant={isComplete ? 'success' : 'primary'} size="lg">
          {percentage}%
        </Badge>
      </div>

      {/* Progress Bar Component */}
      <ProgressBar value={percentage} max={100} animated color={isComplete ? 'var(--success)' : 'var(--primary)'} />

      {/* Dynamic Encouragement Subtext */}
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
        {isComplete
          ? '🎉 Great job! Your profile is 100% complete and fully visible to hiring managers.'
          : 'Complete your profile details to improve job match accuracy and recruiter reach.'}
      </p>

      {/* Navigation Button */}
      <div style={{ marginTop: 'auto', paddingTop: '8px' }}>
        <Link to="/profile" style={{ textDecoration: 'none', width: '100%', display: 'block' }}>
          <Button
            variant={isComplete ? 'secondary' : 'primary'}
            fullWidth
            rightIcon={isComplete ? <ShieldCheck size={16} /> : <ArrowRight size={16} />}
          >
            {isComplete ? 'Manage Profile' : 'Complete Profile'}
          </Button>
        </Link>
      </div>
    </Card>
  );
};

