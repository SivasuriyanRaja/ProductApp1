/**
 * ================================================================
 * COMPONENT: `SettingsSection`
 * ================================================================
 *
 * PURPOSE:
 * Account, privacy, notification preferences, theme selection, and sign-out section card.
 *
 * FEATURES IMPLEMENTED:
 * - 2FA configuration button trigger (`Lock` icon)
 * - Profile visibility selector (`Select` dropdown: `public`, `recruiters_only`, `private`)
 * - Email notifications & job alert checkboxes (`emailNotifications`, `jobAlerts`)
 * - Theme selector button group (`Light`, `Dark`, `System Default` via `useTheme`)
 * - Account logout button trigger (`onLogoutTrigger`)
 *
 * PROPS:
 * - `settings`: `ProfileSettings` object
 * - `onUpdateSettings`: Settings update callback handler
 * - `onLogoutTrigger`: Logout trigger handler
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useState } from 'react';
import type { ProfileSettings } from '@/types/profile';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { Select } from '@/components/ui/Select';
import { useTheme } from '@/hooks/useTheme';
import {
  Settings,
  Shield,
  Bell,
  Sun,
  Moon,
  Laptop,
  LogOut,
  UserCheck,
  Lock,
} from 'lucide-react';

export interface SettingsSectionProps {
  settings: ProfileSettings;
  onUpdateSettings: (newSettings: Partial<ProfileSettings>) => void;
  onLogoutTrigger: () => void;
}

export const SettingsSection = ({
  settings,
  onUpdateSettings,
  onLogoutTrigger,
}: SettingsSectionProps) => {
  const { theme, setTheme } = useTheme();
  const [emailNotifs, setEmailNotifs] = useState(settings.emailNotifications);
  const [jobAlerts, setJobAlerts] = useState(settings.jobAlerts);
  const [visibility, setVisibility] = useState(settings.profileVisibility);

  return (
    <Card style={{ padding: '24px', width: '100%', marginBottom: '24px' }}>
      {/* Header */}
      <SectionHeader
        title="Account & Privacy Settings"
        subtitle="Manage notifications, profile visibility, theme, and security preferences"
        icon={<Settings size={20} />}
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Account Settings & 2FA */}
        <div
          style={{
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <UserCheck size={18} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
              Account Settings
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '14px',
              }}
            >
              <span>Two-Factor Authentication (2FA)</span>
              <Button
                variant="outline"
                size="sm"
                leftIcon={<Lock size={14} />}
                onClick={() => alert('2FA setup available in production build')}
              >
                Configure
              </Button>
            </div>
          </div>
        </div>

        {/* Privacy & Visibility Settings */}
        <div
          style={{
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <Shield size={18} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
              Privacy & Visibility Settings
            </h3>
          </div>
          <Select
            label="Profile Visibility"
            value={visibility}
            onChange={(e) => {
              const val = e.target.value as 'public' | 'private' | 'recruiters_only';
              setVisibility(val);
              onUpdateSettings({ profileVisibility: val });
            }}
            options={[
              { label: 'Public (Visible to all recruiters & employers)', value: 'public' },
              { label: 'Recruiters Only (Hidden from general web search)', value: 'recruiters_only' },
              { label: 'Private (Visible only to me)', value: 'private' },
            ]}
          />
        </div>

        {/* Notification Preferences */}
        <div
          style={{
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <Bell size={18} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
              Notification Preferences
            </h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              <span>Receive Email Notifications for Messages</span>
              <input
                type="checkbox"
                checked={emailNotifs}
                onChange={(e) => {
                  setEmailNotifs(e.target.checked);
                  onUpdateSettings({ emailNotifications: e.target.checked });
                }}
                style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
              />
            </label>
            <label
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                fontSize: '14px',
                cursor: 'pointer',
              }}
            >
              <span>Instant Recommended Job Alerts</span>
              <input
                type="checkbox"
                checked={jobAlerts}
                onChange={(e) => {
                  setJobAlerts(e.target.checked);
                  onUpdateSettings({ jobAlerts: e.target.checked });
                }}
                style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
              />
            </label>
          </div>
        </div>

        {/* Theme Preference Buttons */}
        <div
          style={{
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <Sun size={18} style={{ color: 'var(--primary)' }} />
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
              Theme Settings
            </h3>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <Button
              variant={theme === 'light' ? 'primary' : 'outline'}
              size="sm"
              leftIcon={<Sun size={14} />}
              onClick={() => setTheme('light')}
            >
              Light
            </Button>
            <Button
              variant={theme === 'dark' ? 'primary' : 'outline'}
              size="sm"
              leftIcon={<Moon size={14} />}
              onClick={() => setTheme('dark')}
            >
              Dark
            </Button>
            <Button
              variant={theme === 'system' ? 'primary' : 'outline'}
              size="sm"
              leftIcon={<Laptop size={14} />}
              onClick={() => setTheme('system')}
            >
              System Default
            </Button>
          </div>
        </div>

        {/* Logout UI Entry */}
        <div style={{ marginTop: '8px', borderTop: '1px solid var(--border-color)', paddingTop: '16px' }}>
          <Button
            variant="danger"
            size="md"
            leftIcon={<LogOut size={16} />}
            onClick={onLogoutTrigger}
            style={{ width: '100%', justifyContent: 'center' }}
          >
            Sign Out of Account (Mock UI)
          </Button>
        </div>
      </div>
    </Card>
  );
};

