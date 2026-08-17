/**
 * ================================================================
 * ROUTE: `/dashboard`
 * ================================================================
 *
 * PURPOSE:
 * Job Seeker Dashboard route handler.
 *
 * RENDERS:
 * `DashboardView` - Main candidate command center view.
 *
 * FEATURES:
 * Exposes profile completion, ATS resume score, upcoming assessments,
 * regional leaderboards, notifications alerts, and recommended job feed.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { createFileRoute } from '@tanstack/react-router';
import { DashboardView } from '@/features/dashboard/components/DashboardView';

export const Route = createFileRoute('/dashboard')({
  component: DashboardView,
});

