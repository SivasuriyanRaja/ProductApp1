/**
 * ================================================================
 * COMPONENT: `ProfileHeader`
 * ================================================================
 *
 * PURPOSE:
 * Top banner header card on the candidate profile page.
 *
 * FEATURES IMPLEMENTED:
 * - Candidate avatar with online status indicator
 * - Verified profile badge (`Verified Profile`)
 * - Role title, district location, and current job search status
 * - "Edit Profile" button trigger (`onEditClick`)
 * - Profile Strength & Readiness progress bar (`completionPercentage`)
 *
 * PROPS:
 * - `profile`: Candidate `UserProfile` object
 * - `completionPercentage`: Completion percentage (0 - 100)
 * - `onEditClick`: Edit modal open handler
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { UserProfile } from '@/types/profile';
import { Card } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Badge } from '@/components/ui/Badge';
import { MapPin, Edit3, Briefcase, CheckCircle2 } from 'lucide-react';

export interface ProfileHeaderProps {
  profile: UserProfile;
  completionPercentage: number;
  onEditClick: () => void;
}

export const ProfileHeader = ({
  profile,
  completionPercentage,
  onEditClick,
}: ProfileHeaderProps) => {
  return (
    <Card glass style={{ padding: '24px', width: '100%', marginBottom: '24px' }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}
      >
        {/* Top Info Row */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          {/* Avatar & Candidate Identity Details */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              flexWrap: 'wrap',
            }}
          >
            <Avatar
              src={profile.avatarUrl}
              name={profile.fullName}
              size="xl"
              status="online"
            />
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <h1
                  style={{
                    fontSize: '24px',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    letterSpacing: '-0.02em',
                  }}
                >
                  {profile.fullName}
                </h1>
                <Badge variant="success" size="sm" icon={<CheckCircle2 size={12} />}>
                  Verified Profile
                </Badge>
              </div>
              <p
                style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  color: 'var(--primary)',
                  marginTop: '4px',
                }}
              >
                {profile.role}
              </p>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  marginTop: '8px',
                  flexWrap: 'wrap',
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={14} style={{ color: 'var(--text-muted)' }} />
                  {profile.location} ({profile.district} Dist.)
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Briefcase size={14} style={{ color: 'var(--text-muted)' }} />
                  {profile.status}
                </span>
              </div>
            </div>
          </div>

          {/* Edit Profile Button */}
          <Button
            variant="outline"
            size="md"
            leftIcon={<Edit3 size={16} />}
            onClick={onEditClick}
          >
            Edit Profile
          </Button>
        </div>

        {/* Profile Completion Strength Bar */}
        <div
          style={{
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            marginTop: '4px',
          }}
        >
          <ProgressBar
            value={completionPercentage}
            showLabel
            label="Profile Strength & Readiness"
            color="var(--accent)"
            size="md"
          />
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>
            {completionPercentage >= 90
              ? '🎉 Outstanding! Your profile is recruiter-ready with high visibility.'
              : 'Add missing certificates and skills to boost recruiter visibility.'}
          </p>
        </div>
      </div>
    </Card>
  );
};

