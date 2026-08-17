/**
 * ================================================================
 * FILE: DashboardView.tsx
 * ================================================================
 *
 * PURPOSE:
 * Main Job Seeker candidate dashboard view container.
 *
 * FEATURES IMPLEMENTED:
 * - Displays dynamic welcome header with greeting and unread alerts counter
 * - Displays profile completion percentage card (`calculateProfileCompletion`)
 * - Displays ATS resume score overview card
 * - Displays upcoming assessment test card
 * - Displays district, state, and national leaderboards card
 * - Displays recommended job feed with client-side filter controls
 * - Displays notification alerts feed with mark-all-read action
 * - Floating toast alert notifications (`Toast`)
 *
 * HOW IT WORKS:
 * 1. Loads initial dashboard data from `mockDashboardData`.
 * 2. Computes profile completion using `calculateProfileCompletion(initialMockProfile)`.
 * 3. Renders top navigation bar, header, 4-card metrics grid, recommended jobs feed, and notifications.
 * 4. Handles notification action routing and mark-all-as-read state updates.
 *
 * DATA SOURCE:
 * - `mockDashboardData` (`src/features/dashboard/data/mockDashboardData.ts`)
 * - `initialMockProfile` (`src/features/profile/data/mockProfileData.ts`)
 *
 * CONNECTED MODULES:
 * - `DashboardHeader`
 * - `ProfileCompletionCard`
 * - `ResumeScoreCard`
 * - `UpcomingTestsCard`
 * - `LeaderboardCard`
 * - `RecommendedJobsSection`
 * - `NotificationsSection`
 * - `Toast`
 *
 * IMPLEMENTATION STATUS:
 * Complete & Interactive Frontend View.
 * ================================================================
 */

import { useState, useRef } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { initialMockProfile } from '@/features/profile/data/mockProfileData';
import { calculateProfileCompletion } from '@/features/profile/utils/profileUtils';
import { mockDashboardData } from '../data/mockDashboardData';
import { DashboardHeader } from './DashboardHeader';
import { ProfileCompletionCard } from './ProfileCompletionCard';
import { ResumeScoreCard } from './ResumeScoreCard';
import { UpcomingTestsCard } from './UpcomingTestsCard';
import { RecommendedJobsSection } from './RecommendedJobsSection';
import { LeaderboardCard } from './LeaderboardCard';
import { NotificationsSection } from './NotificationsSection';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toast } from '@/components/ui/Toast';
import { LayoutDashboard, User, ArrowLeft, FileText } from 'lucide-react';
import type { RecommendedJob, DashboardNotification, LeaderboardLevel } from '../types/dashboard';

export const DashboardView = () => {
  const navigate = useNavigate();

  // Local dashboard state initialized with mock data
  const [dashboardState, setDashboardState] = useState(mockDashboardData);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'info' | 'success' | 'warning' | 'error'>('info');

  // DOM Refs for smooth scroll jump navigation
  const upcomingTestRef = useRef<HTMLDivElement>(null);
  const leaderboardRef = useRef<HTMLDivElement>(null);

  // Compute profile completion dynamically using existing profile algorithm
  const profileCompletionPercentage = calculateProfileCompletion(initialMockProfile);

  // Helper trigger for displaying floating toast messages
  const showToast = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    setToastType(type);
    setToastMessage(message);
  };

  // Handles notification action clicks (routes to page or shows toast)
  const handleNotificationActionClick = (notif: DashboardNotification) => {
    if (notif.actionTarget === '/profile') {
      navigate({ to: '/profile' });
    } else if (notif.actionTarget === '/dashboard') {
      navigate({ to: '/dashboard' });
    } else if (notif.actionTarget === '/resume') {
      navigate({ to: '/resume' });
    } else if (notif.actionTarget === '/assessment' || notif.type === 'assessment') {
      navigate({ to: '/assessment' });
    } else {
      showToast(`Action triggered: ${notif.title}. (Module ready for backend API integration)`, 'info');
    }
  };

  // Marks all notifications as read in component state
  const handleMarkAllNotificationsRead = () => {
    setDashboardState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, isRead: true })),
    }));
    showToast('All notifications marked as read.', 'success');
  };

  // View job details handler
  const handleViewJobClick = (job: RecommendedJob) => {
    showToast(`Viewing details for ${job.title} at ${job.company}`, 'info');
  };

  // Scroll to upcoming assessment details
  const handleViewUpcomingTest = () => {
    upcomingTestRef.current?.scrollIntoView({ behavior: 'smooth' });
    showToast('Scrolling to upcoming assessment details.', 'info');
  };

  // Scroll to leaderboard rankings
  const handleViewRanking = (level: LeaderboardLevel) => {
    leaderboardRef.current?.scrollIntoView({ behavior: 'smooth' });
    const rankInfo = dashboardState.leaderboards[level];
    showToast(
      `Ranked #${rankInfo.rank} in ${rankInfo.locationName} (${level.toUpperCase()} level).`,
      'info'
    );
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Mobile & Desktop Navigation Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          backgroundColor: 'var(--glass-bg)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-color)',
          padding: '12px 16px',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <ArrowLeft size={16} />
              <span className="hidden-xs">Overview</span>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  padding: '6px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--primary-subtle)',
                  color: 'var(--primary)',
                  display: 'flex',
                }}
              >
                <LayoutDashboard size={18} />
              </div>
              <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                Job Seeker Dashboard
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link to="/resume" style={{ textDecoration: 'none' }}>
              <button
                type="button"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <FileText size={16} />
                <span className="hidden-xs">Resume & AI</span>
              </button>
            </Link>

            <Link to="/profile" style={{ textDecoration: 'none' }}>
              <button
                type="button"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--primary-subtle)',
                  color: 'var(--primary)',
                  border: '1px solid transparent',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <User size={16} />
                <span className="hidden-xs">My Profile</span>
              </button>
            </Link>

            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main
        style={{
          flex: 1,
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto',
          padding: '24px 16px 48px 16px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
      >
        {/* 1. Welcome Header */}
        <DashboardHeader
          user={initialMockProfile.personalInfo}
          notificationCount={dashboardState.notifications.filter((n) => !n.isRead).length}
          onNotificationClick={() => {
            const notifEl = document.getElementById('notifications-section');
            notifEl?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 2, 3, 4, 6. Top Metrics & Features Row (Profile Completion, Resume Score, Upcoming Test, Leaderboard) */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px',
          }}
        >
          {/* Profile Completion Card */}
          <ProfileCompletionCard percentage={profileCompletionPercentage} />

          {/* AI Resume Score Card */}
          <ResumeScoreCard
            data={dashboardState.resumeScore}
            onViewAnalysisClick={() => navigate({ to: '/resume' })}
          />

          {/* Upcoming Assessment Card */}
          <div ref={upcomingTestRef} style={{ height: '100%' }}>
            <UpcomingTestsCard
              test={dashboardState.upcomingTest}
              onPrepareClick={() => navigate({ to: '/assessment' })}
            />
          </div>

          {/* Leaderboard Card */}
          <div ref={leaderboardRef} style={{ height: '100%' }}>
            <LeaderboardCard
              leaderboards={dashboardState.leaderboards}
              onViewUpcomingTestClick={handleViewUpcomingTest}
              onViewRankingClick={handleViewRanking}
            />
          </div>
        </div>

        {/* 5. Recommended Jobs Section */}
        <RecommendedJobsSection
          jobs={dashboardState.recommendedJobs}
          onViewJobClick={handleViewJobClick}
        />

        {/* 7. Notifications Section */}
        <div id="notifications-section">
          <NotificationsSection
            notifications={dashboardState.notifications}
            onNotificationActionClick={handleNotificationActionClick}
            onMarkAllReadClick={handleMarkAllNotificationsRead}
          />
        </div>
      </main>

      {/* Floating Toast Alerts */}
      <Toast
        isVisible={Boolean(toastMessage)}
        message={toastMessage || ''}
        type={toastType}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
};

