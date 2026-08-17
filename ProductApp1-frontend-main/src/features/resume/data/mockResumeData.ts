/**
 * ================================================================
 * MOCK DATA: `mockResumeData`
 * ================================================================
 *
 * PURPOSE:
 * Mock dataset simulating resume PDF parsing, ATS scoring (87/100), skill gap identification, and AI recommendation generation.
 *
 * CONTAINS:
 * - `mockATSScore`: Single source of truth for ATS score rating (87/100, Good)
 * - `mockResumeData`: Master resume module state object (`currentFile`, `extractedData`, `skillGap`, `suggestions`)
 *
 * USED BY:
 * - `ResumeView.tsx` (`src/features/resume/components/ResumeView.tsx`)
 * - `ATSResumeScoreCard.tsx` (`src/features/resume/components/ATSResumeScoreCard.tsx`)
 * - `SkillGapAnalysis.tsx` (`src/features/resume/components/SkillGapAnalysis.tsx`)
 *
 * IMPLEMENTATION STATUS:
 * Mock Dataset / Integration-Ready for AI PDF parser backend endpoints.
 * ================================================================
 */

import type { ResumeModuleData, ATSScoreBreakdown } from '../types/resume';
import { initialMockProfile } from '@/features/profile/data/mockProfileData';

/**
 * Shared single source of truth for ATS score rating and keyword coverage analysis.
 */
export const mockATSScore: ATSScoreBreakdown = {
  score: 87,
  maxScore: 100,
  status: 'Good',
  summary:
    'Your resume is strong, but adding unit testing experience and measurable project outcomes can push your ATS score into the Excellent range.',
  strengths: [
    'Strong frontend technology stack (React, TypeScript, ES6+ JavaScript).',
    'Clear education background with high CGPA from accredited university.',
    'Verified skill credentials and relevant project experience.',
  ],
  improvementAreas: [
    'Add measurable project achievements with quantified metrics (e.g. % performance increase).',
    'Include unit testing frameworks (e.g. Vitest, Jest) for higher ATS keyword coverage.',
    'Highlight DevOps & containerization knowledge (e.g. Docker, CI/CD pipelines).',
  ],
};

/**
 * Master aggregate dataset for the Resume feature module.
 */
export const mockResumeData: ResumeModuleData = {
  // Current active resume document metadata
  currentFile: {
    name: 'Arjun_V_Nair_Resume_2025.pdf',
    size: 1468006, // ~1.4 MB
    formattedSize: '1.4 MB',
    type: 'pdf',
    uploadDate: 'Aug 05, 2025',
    status: 'success',
  },
  atsScore: mockATSScore,
  // Parsed profile data sync payload
  extractedData: {
    personalInfo: { ...initialMockProfile.personalInfo },
    education: [...initialMockProfile.education],
    skills: [...initialMockProfile.skills],
    projects: [...initialMockProfile.projects],
    experience: [...initialMockProfile.experience],
    certificates: [...initialMockProfile.certificates],
  },
  // Candidate vs job role skill gap comparison
  skillGap: {
    targetRole: 'Frontend Developer',
    candidateSkills: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'HTML5 & CSS3', 'Git & GitHub Workflow'],
    requiredJobSkills: [
      'React.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Git & GitHub Workflow',
      'Unit Testing (Vitest/Jest)',
      'Docker Basics',
      'CI/CD Pipelines',
    ],
    matchingSkills: ['React.js', 'TypeScript', 'JavaScript (ES6+)', 'Git & GitHub Workflow'],
    missingSkills: ['Unit Testing (Vitest/Jest)', 'Docker Basics', 'CI/CD Pipelines'],
    recommendedSkills: ['Unit Testing (Vitest/Jest)', 'Docker Basics', 'CI/CD Pipelines'],
  },
  // Categorized AI career development suggestions
  suggestions: {
    resumeImprovements: [
      'Quantify project outcomes (e.g. "Improved initial load speed by 35% using code splitting").',
      'Add a dedicated "Key Competencies" section near the top of your resume.',
      'Format work experience using clear bullet points with action verbs (Built, Architected, Optimized).',
    ],
    skillImprovements: [
      'Learn React Testing Library and Vitest for frontend test coverage.',
      'Build containerized development environments using Docker.',
      'Set up GitHub Actions for automated build and lint checks.',
    ],
    profileImprovements: [
      'Ensure all open-source projects on GitHub have comprehensive README documentation.',
      'Link your active LeetCode and HackerRank profiles on your resume.',
      'Add a short video introduction or personal developer portfolio site link.',
    ],
    assessmentPrep: [
      'Review Data Structures & Algorithms fundamentals in Java/JavaScript.',
      'Practice timed coding challenges on array manipulations and string algorithms.',
      'Brush up on React component lifecycle, hooks optimization, and state management.',
    ],
  },
};

