/**
 * ================================================================
 * ROUTE: `/profile`
 * ================================================================
 *
 * PURPOSE:
 * Candidate Profile page route handler.
 *
 * RENDERS:
 * `ProfileView` - Candidate profile management & editing view.
 *
 * FEATURES:
 * Exposes personal details, experience, education, projects, certifications,
 * skill badges (Verified vs Profile vs Missing), and profile edit modal.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { createFileRoute } from '@tanstack/react-router';
import { ProfileView } from '@/features/profile/components/ProfileView';

export const Route = createFileRoute('/profile')({
  component: ProfileView,
});

