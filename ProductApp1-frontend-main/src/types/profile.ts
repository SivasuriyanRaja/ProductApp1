/**
 * ================================================================
 * FILE: src/types/profile.ts
 * ================================================================
 *
 * PURPOSE:
 * Core TypeScript type definitions for the Job Seeker profile domain.
 *
 * INTERFACES CONTAINS:
 * - `UserProfile`: Personal information and contact details
 * - `Education`: Academic background details
 * - `Skill`: Technical skill entity with verification status
 * - `Project`: Portfolio project entry
 * - `Experience`: Work experience record
 * - `Certificate`: Earned certification item
 * - `ProfessionalProfile`: External social/technical links (GitHub, LinkedIn)
 * - `ProfileSettings`: Candidate privacy & notification preferences
 * - `CompleteJobSeekerProfile`: Master aggregate candidate profile entity
 * ================================================================
 */

/**
 * Categorized candidate proficiency skill level.
 */
export type SkillLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

/**
 * Candidate personal information and primary contact details.
 */
export interface UserProfile {
  id: string;
  fullName: string;
  role: string;
  status: string;
  district: string;
  location: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  preferredJobRole: string;
  bio?: string;
  avatarUrl?: string;
}

/**
 * Academic education background entry.
 */
export interface Education {
  id: string;
  institution: string;
  degree: string;
  department: string;
  startYear: number;
  graduationYear: number;
  cgpa: number;
  maxCgpa: number;
}

/**
 * Candidate skill competency with verification state.
 */
export interface Skill {
  id: string;
  name: string;
  category: string;
  level: SkillLevel;
  isVerified: boolean;
  verificationSource?: string;
}

/**
 * Candidate portfolio software project entry.
 */
export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  startDate?: string;
  endDate?: string;
}

/**
 * Candidate professional work experience entry.
 */
export interface Experience {
  id: string;
  company: string;
  role: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
  description: string;
  achievements?: string[];
}

/**
 * Verified industry certificate entry.
 */
export interface Certificate {
  id: string;
  name: string;
  issuingOrganization: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
}

/**
 * Professional profile or portfolio web link.
 */
export interface ProfessionalProfile {
  id: string;
  platform: 'LinkedIn' | 'GitHub' | 'Portfolio' | 'Personal Website' | 'LeetCode' | 'HackerRank' | string;
  url: string;
  username?: string;
}

/**
 * Job Seeker account and privacy preferences settings.
 */
export interface ProfileSettings {
  emailNotifications: boolean;
  jobAlerts: boolean;
  profileVisibility: 'public' | 'private' | 'recruiters_only';
  twoFactorEnabled: boolean;
}

/**
 * Complete Job Seeker profile master entity structure.
 */
export interface CompleteJobSeekerProfile {
  personalInfo: UserProfile;
  education: Education[];
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  certificates: Certificate[];
  professionalProfiles: ProfessionalProfile[];
  settings: ProfileSettings;
}

