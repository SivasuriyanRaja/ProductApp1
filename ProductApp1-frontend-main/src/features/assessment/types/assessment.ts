/**
 * ================================================================
 * FILE: src/features/assessment/types/assessment.ts
 * ================================================================
 *
 * PURPOSE:
 * TypeScript types and interfaces for the Job Seeker online skill assessment engine.
 *
 * CONTAINS:
 * - `AssessmentStatus`: Assessment status lifecycle union type
 * - `Assessment`: Assessment test metadata definition
 * - `AssessmentQuestion`: Individual multiple-choice question definition
 * - `Answer`: Candidate answer submission state tracking
 * - `AssessmentAttempt`: Active test attempt state timer and answers dictionary
 * - `SkillResult` & `AssessmentResult`: Post-test scoring report and skill breakdowns
 * - `LeaderboardResult`: Regional candidate ranking percentile calculation
 * - `EnvironmentCheckStatus`: System compatibility proctoring check state
 * ================================================================
 */

/**
 * Assessment lifecycle status state union.
 */
export type AssessmentStatus = 'upcoming' | 'ready' | 'in-progress' | 'completed' | 'expired';

/**
 * Question difficulty level rating.
 */
export type AssessmentQuestionDifficulty = 'easy' | 'medium' | 'hard';

/**
 * Skill assessment test configuration entity.
 */
export interface Assessment {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  totalQuestions: number;
  totalMarks: number;
  passingScore: number;
  skills: string[];
  targetRoles: string[];
  scheduledDate: string;
  scheduledTime: string;
  status: AssessmentStatus;
}

/**
 * Single multiple-choice question item.
 */
export interface AssessmentQuestion {
  id: string;
  questionNumber: number;
  question: string;
  options: string[];
  correctOption: number; // 0-based index of correct option
  skill: string;
  difficulty: AssessmentQuestionDifficulty;
  marks: number;
}

/**
 * Candidate response record for a specific question.
 */
export interface Answer {
  questionId: string;
  selectedOption: number | null;
  isAnswered: boolean;
  isMarkedForReview?: boolean;
}

/**
 * Candidate active test attempt session tracker.
 */
export interface AssessmentAttempt {
  assessmentId: string;
  startedAt?: string;
  submittedAt?: string;
  answers: Record<string, number>; // questionId -> selectedOption index
  answeredCount: number;
  unansweredCount: number;
  remainingSeconds: number;
  status: 'not_started' | 'in_progress' | 'submitted';
}

/**
 * Skill-specific performance score breakdown item.
 */
export interface SkillResult {
  skill: string;
  totalQuestions: number;
  correctAnswers: number;
  score: number;
  percentage: number;
  performanceLevel: 'Needs Improvement' | 'Good' | 'Strong' | 'Excellent';
}

/**
 * Complete post-assessment score scorecard.
 */
export interface AssessmentResult {
  assessmentId: string;
  score: number;
  totalMarks: number;
  percentage: number;
  passed: boolean;
  rank: number;
  totalCandidates: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  skillResults: SkillResult[];
  completedAt: string;
}

/**
 * Regional leaderboard tier classification union type.
 */
export type LeaderboardLevel = 'district' | 'state' | 'national';

/**
 * Regional candidate leaderboard rank entry.
 */
export interface LeaderboardResult {
  level: LeaderboardLevel;
  locationName: string;
  rank: number;
  totalCandidates: number;
  percentile: number;
  message: string;
}

/**
 * Individual hardware/environment proctoring check state.
 */
export type CheckState = 'pending' | 'checking' | 'ready' | 'blocked';

/**
 * System hardware & web platform proctoring check readiness summary.
 */
export interface EnvironmentCheckStatus {
  camera: CheckState;
  microphone: CheckState;
  screenShare: CheckState;
  browser: CheckState;
  network: CheckState;
  overallStatus: CheckState;
}

