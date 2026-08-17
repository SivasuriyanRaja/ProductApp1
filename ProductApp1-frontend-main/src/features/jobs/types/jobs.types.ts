/**
 * ================================================================
 * FILE: src/features/jobs/types/jobs.types.ts
 * ================================================================
 *
 * PURPOSE:
 * TypeScript type interfaces for job postings and filter parameters.
 * ================================================================
 */

/**
 * Job posting entity structure.
 */
export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  description: string;
  salaryRange?: string;
  postedAt: string;
}

/**
 * Job search and filtering query parameters payload.
 */
export interface JobFilterParams {
  search?: string;
  location?: string;
  type?: Job['type'];
  page?: number;
  limit?: number;
}

