/**
 * ================================================================
 * COMPONENT: `NotificationsSection`
 * ================================================================
 *
 * PURPOSE:
 * Notifications alert feed section displaying assessment reminders, job alerts, and ranking updates.
 *
 * FEATURES IMPLEMENTED:
 * - Unread counter calculation (`unreadCount`)
 * - Visual unread highlight card styling (subtle primary background + blue dot)
 * - Category icon mapping (`assessment`, `job`, `ranking`, `profile`, `system`)
 * - Action button trigger for notification shortcuts (`actionLabel`, `actionTarget`)
 * - "Mark All Read" bulk action button (`onMarkAllReadClick`)
 *
 * PROPS:
 * - `notifications`: List of `DashboardNotification` items
 * - `onNotificationActionClick`: Click handler when candidate clicks notification action button
 * - `onMarkAllReadClick`: Click handler marking all items read
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Bell, Flame, Briefcase, Trophy, UserCheck, Check } from 'lucide-react';
import type { DashboardNotification } from '../types/dashboard';

interface NotificationsSectionProps {
  notifications: DashboardNotification[];
  onNotificationActionClick?: (notification: DashboardNotification) => void;
  onMarkAllReadClick?: () => void;
}

export const NotificationsSection = ({
  notifications,
  onNotificationActionClick,
  onMarkAllReadClick,
}: NotificationsSectionProps) => {
  // Select notification icon by category
  const getNotificationIcon = (type: DashboardNotification['type']) => {
    switch (type) {
      case 'assessment':
        return <Flame size={16} style={{ color: 'var(--danger)' }} />;
      case 'job':
        return <Briefcase size={16} style={{ color: 'var(--primary)' }} />;
      case 'ranking':
        return <Trophy size={16} style={{ color: 'var(--warning)' }} />;
      case 'profile':
        return <UserCheck size={16} style={{ color: 'var(--success)' }} />;
      default:
        return <Bell size={16} style={{ color: 'var(--accent)' }} />;
    }
  };

  // Calculate unread count
  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <section style={{ marginBottom: '32px' }}>
      {/* Section Header with Unread Badge & Mark All Read Action */}
      <SectionHeader
        title="Notifications & Updates"
        subtitle="Actionable alerts regarding skill assessments, job matches, and regional rankings"
        icon={<Bell size={20} />}
        badge={
          unreadCount > 0 ? (
            <Badge variant="danger" size="sm">
              {unreadCount} New
            </Badge>
          ) : undefined
        }
        action={
          unreadCount > 0 ? (
            <Button variant="outline" size="sm" leftIcon={<Check size={14} />} onClick={onMarkAllReadClick}>
              Mark All Read
            </Button>
          ) : undefined
        }
      />

      {/* Notifications List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {notifications.map((notif) => (
          <div
            key={notif.id}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '16px',
              padding: '16px',
              backgroundColor: notif.isRead ? 'var(--bg-card)' : 'var(--primary-subtle)',
              borderRadius: '12px',
              border: `1px solid ${notif.isRead ? 'var(--border-color)' : 'rgba(59, 130, 246, 0.3)'}`,
              boxShadow: notif.isRead ? 'none' : 'var(--shadow-sm)',
              flexWrap: 'wrap',
              transition: 'background-color 0.2s ease',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', flex: 1, minWidth: '240px' }}>
              {/* Category Icon */}
              <div
                style={{
                  padding: '10px',
                  borderRadius: '10px',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {getNotificationIcon(notif.type)}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h4
                    style={{
                      fontSize: '14px',
                      fontWeight: notif.isRead ? 600 : 700,
                      color: 'var(--text-primary)',
                      margin: 0,
                    }}
                  >
                    {notif.title}
                  </h4>
                  {/* Unread indicator dot */}
                  {!notif.isRead && (
                    <span
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--primary)',
                        display: 'inline-block',
                      }}
                      aria-label="Unread notification"
                    />
                  )}
                </div>

                <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
                  {notif.message}
                </p>

                <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px' }}>
                  {notif.timestamp}
                </span>
              </div>
            </div>

            {/* Notification Shortcut Action Button */}
            {notif.actionLabel && (
              <div style={{ alignSelf: 'center' }}>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => onNotificationActionClick?.(notif)}
                >
                  {notif.actionLabel}
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

