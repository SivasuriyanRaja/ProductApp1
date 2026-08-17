/**
 * ================================================================
 * TYPES: Resume & AI Analysis (`resume.ts`)
 * ================================================================
 *
 * PURPOSE:
 * TypeScript interface contracts for resume file upload, AI parsing, ATS scoring, skill gaps, and auto-profile sync.
 *
 * EXPORTED INTERFACES:
 * - `ResumeFile`: Uploaded resume metadata (`name`, `size`, `type`, `uploadDate`, `status`)
 * - `ATSScoreBreakdown`: ATS parser score breakdown (`score`, `status`, `strengths`, `improvementAreas`)
 * - `ResumeExtractedData`: Parsed profile entities (`personalInfo`, `education`, `skills`, `projects`, `experience`, `certificates`)
 * - `SkillGapInfo`: Target role skill comparison (`matchingSkills`, `missingSkills`, `recommendedSkills`)
 * - `AISuggestions`: Categorized AI improvement recommendations
 * - `ResumeModuleData`: Aggregate state data model for the entire Resume feature module
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type {
  UserProfile,
  Education,
  Skill,
  Project,
  Experience,
  Certificate,
} from '@/types/profile';

/** Metadata for an uploaded resume document file */
export interface ResumeFile {
  name: string;
  size: number;
  formattedSize: string;
  type: 'pdf' | 'docx';
  uploadDate: string;
  status: 'idle' | 'uploading' | 'success' | 'error';
  errorMessage?: string;
}

/** Detailed ATS score breakdown and feedback lists */
export interface ATSScoreBreakdown {
  score: number;
  maxScore: number;
  status: 'Needs Work' | 'Fair' | 'Good' | 'Excellent';
  summary: string;
  strengths: string[];
  improvementAreas: string[];
}

/** Structured candidate data extracted from uploaded resume document */
export interface ResumeExtractedData {
  personalInfo: UserProfile;
  education: Education[];
  skills: Skill[];
  projects: Project[];
  experience: Experience[];
  certificates: Certificate[];
}

/** Skill gap comparison against target job requirements */
export interface SkillGapInfo {
  targetRole: string;
  candidateSkills: string[];
  requiredJobSkills: string[];
  matchingSkills: string[];
  missingSkills: string[];
  recommendedSkills: string[];
}

/** Categorized AI-generated career and profile improvement suggestions */
export interface AISuggestions {
  resumeImprovements: string[];
  skillImprovements: string[];
  profileImprovements: string[];
  assessmentPrep: string[];
}

/** Master aggregate dataset for the Resume feature module */
export interface ResumeModuleData {
  currentFile: ResumeFile;
  atsScore: ATSScoreBreakdown;
  extractedData: ResumeExtractedData;
  skillGap: SkillGapInfo;
  suggestions: AISuggestions;
}

