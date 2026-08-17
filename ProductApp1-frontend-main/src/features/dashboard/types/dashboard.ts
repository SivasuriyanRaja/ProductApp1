/**
 * ================================================================
 * FILE: src/features/dashboard/types/dashboard.ts
 * ================================================================
 *
 * PURPOSE:
 * Core TypeScript interfaces defining candidate dashboard metrics, upcoming tests, leaderboards, jobs, and notifications.
 *
 * INTERFACES CONTAINS:
 * - `ResumeScore`: ATS resume score overview payload
 * - `UpcomingTest`: Scheduled skill assessment reminder entity
 * - `RecommendedJob`: Personalized job match item
 * - `JobFilterState`: Dashboard job search filter parameters
 * - `LeaderboardEntry`: Regional candidate ranking data
 * - `DashboardNotification`: Interactive alert notification item
 * - `DashboardData`: Master aggregate payload structure for dashboard feed
 * ================================================================
 */

/**
 * ATS resume compatibility score overview metrics.
 */
export interface ResumeScore {
  score: number;
  maxScore: number;
  status: 'Needs Work' | 'Fair' | 'Good' | 'Excellent';
  summary: string;
  improvementAreas: string[];
}

/**
 * Scheduled skill assessment test reminder item.
 */
export interface UpcomingTest {
  id: string;
  title: string;
  skillsCovered: string[];
  date: string;
  time: string;
  status: 'Upcoming' | 'Registration Open' | 'Completed';
  importanceMessage: string;
  isRegistered?: boolean;
}

/**
 * Personalized job match item with verified skill match percentage.
 */
export interface RecommendedJob {
  id: string;
  title: string;
  company: string;
  district: string;
  location: string;
  requiredSkills: string[];
  experienceLevel: 'Fresher' | '0-1 Years' | '1-3 Years' | '3-5 Years' | '5+ Years';
  jobType: 'Full-time' | 'Part-time' | 'Internship' | 'Contract';
  workMode: 'On-site' | 'Remote' | 'Hybrid';
  matchPercentage: number;
  salary?: string;
  postedDate: string;
}

/**
 * Dashboard job recommendation search filter options state.
 */
export interface JobFilterState {
  skill: string;
  district: string;
  experience: string;
  jobType: string;
  workMode: string;
}

/**
 * Regional leaderboard tier classification union type.
 */
export type LeaderboardLevel = 'district' | 'state' | 'national';

/**
 * Regional candidate leaderboard rank entry.
 */
export interface LeaderboardEntry {
  level: LeaderboardLevel;
  locationName: string;
  rank?: number;
  totalCandidates?: number;
  isCompleted: boolean;
  score?: number;
  encouragingMessage: string;
}

/**
 * Candidate notification alert item.
 */
export interface DashboardNotification {
  id: string;
  type: 'assessment' | 'job' | 'ranking' | 'profile' | 'system';
  title: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  actionLabel?: string;
  actionTarget?: string; // Path if valid or undefined
}

/**
 * Master aggregate dataset structure for the candidate dashboard.
 */
export interface DashboardData {
  resumeScore: ResumeScore;
  upcomingTest: UpcomingTest;
  recommendedJobs: RecommendedJob[];
  leaderboards: Record<LeaderboardLevel, LeaderboardEntry>;
  notifications: DashboardNotification[];
}

