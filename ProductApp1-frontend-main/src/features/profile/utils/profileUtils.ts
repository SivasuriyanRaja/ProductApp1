/**
 * ================================================================
 * UTILITY: `calculateProfileCompletion`
 * ================================================================
 *
 * PURPOSE:
 * Deterministic candidate profile completion percentage calculator (0 - 100%).
 *
 * SCORING ALGORITHM BREAKDOWN:
 * - Personal Info: Max 30 points (4 pts fullName, 4 email, 3 phone, 3 location, 4 role, 4 title, 4 bio, 4 avatar)
 * - Education: Max 15 points (10 pts for entries, 5 pts for CGPA/degree)
 * - Skills: Max 20 points (4 pts per skill, max 20 pts at 5+ skills)
 * - Projects: Max 15 points (8 pts for 1 project, 15 pts for 2+ projects)
 * - Experience: Max 10 points (10 pts for 1+ experience entries)
 * - Certificates: Max 5 points (5 pts for 1+ certificates)
 * - Social Profiles: Max 5 points (3 pts for 1 profile, 5 pts for 2+ profiles)
 *
 * RETURNS:
 * Integer score clamped between 0 and 100.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { CompleteJobSeekerProfile } from '@/types/profile';

/**
 * Calculates total profile completion percentage score for candidate.
 */
export function calculateProfileCompletion(profile: CompleteJobSeekerProfile): number {
  let score = 0;
  const { personalInfo, education, skills, projects, experience, certificates, professionalProfiles } =
    profile;

  // Personal Info (Max 30 points)
  if (personalInfo.fullName) score += 4;
  if (personalInfo.email) score += 4;
  if (personalInfo.phone) score += 3;
  if (personalInfo.location || personalInfo.district) score += 3;
  if (personalInfo.preferredJobRole) score += 4;
  if (personalInfo.role) score += 4;
  if (personalInfo.bio) score += 4;
  if (personalInfo.avatarUrl) score += 4;

  // Education (Max 15 points)
  if (education.length > 0) {
    score += 10;
    if (education[0].cgpa && education[0].degree) score += 5;
  }

  // Skills (Max 20 points)
  if (skills.length >= 5) {
    score += 20;
  } else if (skills.length > 0) {
    score += skills.length * 4;
  }

  // Projects (Max 15 points)
  if (projects.length >= 2) {
    score += 15;
  } else if (projects.length === 1) {
    score += 8;
  }

  // Experience (Max 10 points)
  if (experience.length >= 1) {
    score += 10;
  }

  // Certificates (Max 5 points)
  if (certificates.length >= 1) {
    score += 5;
  }

  // Professional Profiles (Max 5 points)
  if (professionalProfiles.length >= 2) {
    score += 5;
  } else if (professionalProfiles.length === 1) {
    score += 3;
  }

  return Math.min(100, Math.max(0, score));
}

