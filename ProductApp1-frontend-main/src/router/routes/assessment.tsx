/**
 * ================================================================
 * ROUTE: `/assessment`
 * ================================================================
 *
 * PURPOSE:
 * Skill Assessment module route handler.
 *
 * RENDERS:
 * `AssessmentView` - Interactive timed skill assessment test engine.
 *
 * FEATURES:
 * Exposes environment check, proctoring integrity monitoring (tab switch tracking),
 * timer countdown, question navigator, and ranking summary.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { createFileRoute } from '@tanstack/react-router';
import { AssessmentView } from '@/features/assessment/components/AssessmentView';

export const Route = createFileRoute('/assessment')({
  component: AssessmentView,
});

