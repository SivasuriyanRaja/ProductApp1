/**
 * ================================================================
 * ROUTE: `/resume`
 * ================================================================
 *
 * PURPOSE:
 * Resume & AI Intelligence route handler.
 *
 * RENDERS:
 * `ResumeView` - Resume uploader, ATS score, and AI skill gap analysis view.
 *
 * FEATURES:
 * Exposes file drag & drop, file preview, ATS score calculator (0-100%),
 * skill gap analysis, AI optimization suggestions, and profile generation.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { createFileRoute } from '@tanstack/react-router';
import { ResumeView } from '@/features/resume/components/ResumeView';

export const Route = createFileRoute('/resume')({
  component: ResumeView,
});

