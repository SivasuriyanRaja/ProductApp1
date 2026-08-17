/**
 * ================================================================
 * COMPONENT: `DashboardHeader`
 * ================================================================
 *
 * PURPOSE:
 * Top greeting card header component for candidate dashboard.
 *
 * FEATURES IMPLEMENTED:
 * - Dynamic time-of-day greeting generation (`Good Morning` / `Afternoon` / `Evening`)
 * - Candidate avatar displaying online status badge
 * - Candidate district badge pill (`MapPin`)
 * - Notification bell button with unread count badge overlay (`9+` formatting)
 *
 * PROPS:
 * - `user`: Candidate profile data object
 * - `notificationCount`: Unread alerts counter
 * - `onNotificationClick`: Callback triggering scroll to notifications section
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { MapPin, Bell, Sparkles } from 'lucide-react';
import type { UserProfile } from '@/types/profile';

interface DashboardHeaderProps {
  user: UserProfile;
  notificationCount?: number;
  onNotificationClick?: () => void;
}

export const DashboardHeader = ({
  user,
  notificationCount = 0,
  onNotificationClick,
}: DashboardHeaderProps) => {
  // Extract first name dynamically from user's full name
  const firstName = user.fullName ? user.fullName.trim().split(' ')[0] : 'Job Seeker';

  // Determine time-based greeting dynamically
  const hour = new Date().getHours();
  let timeGreeting = 'Good Morning';
  if (hour >= 12 && hour < 17) {
    timeGreeting = 'Good Afternoon';
  } else if (hour >= 17) {
    timeGreeting = 'Good Evening';
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        padding: '20px 24px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '16px',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-md)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        flexWrap: 'wrap',
      }}
    >
      {/* Candidate Avatar & Greeting Subtext */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flex: 1, minWidth: '240px' }}>
        <Avatar
          src={user.avatarUrl}
          name={user.fullName}
          size="lg"
          status="online"
          aria-label={`${user.fullName}'s avatar`}
        />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <h1
              style={{
                fontSize: '22px',
                fontWeight: 800,
                color: 'var(--text-primary)',
                letterSpacing: '-0.02em',
                margin: 0,
              }}
            >
              {timeGreeting}, {firstName}! 👋
            </h1>
            {user.district && (
              <Badge variant="primary" size="sm" icon={<MapPin size={12} />}>
                {user.district}
              </Badge>
            )}
          </div>

          <p
            style={{
              fontSize: '14px',
              color: 'var(--text-secondary)',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Sparkles size={15} style={{ color: 'var(--warning)', flexShrink: 0 }} />
            Ready to prove your skills and get hired today?
          </p>
        </div>
      </div>

      {/* Notification Bell Button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <button
          type="button"
          onClick={onNotificationClick}
          aria-label={`View notifications (${notificationCount} unread)`}
          style={{
            position: 'relative',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '44px',
            height: '44px',
            borderRadius: '12px',
            backgroundColor: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            transition: 'all 0.2s ease',
          }}
        >
          <Bell size={20} />
          {/* Unread count badge overlay */}
          {notificationCount > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: 'var(--danger)',
                color: '#ffffff',
                fontSize: '11px',
                fontWeight: 700,
                borderRadius: '999px',
                minWidth: '18px',
                height: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0 4px',
                border: '2px solid var(--bg-primary)',
              }}
            >
              {notificationCount > 9 ? '9+' : notificationCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
};

