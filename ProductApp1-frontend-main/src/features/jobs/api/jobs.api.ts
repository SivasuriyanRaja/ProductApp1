/**
 * ================================================================
 * API: Jobs Endpoints (`jobs.api.ts`)
 * ================================================================
 *
 * PURPOSE:
 * REST API client wrapper for fetching job postings and job details.
 *
 * METHODS IMPLEMENTED:
 * - `jobsApi.getJobs(params)`: GET `/jobs` with search/location query filters
 * - `jobsApi.getJobById(id)`: GET `/jobs/:id` detail fetcher
 *
 * CONNECTED HOOKS:
 * Consumed by `useJobs` and `useJobDetails` custom hooks in `src/features/jobs/hooks/useJobs.ts`.
 *
 * IMPLEMENTATION STATUS:
 * Integration-Ready API Client.
 * ================================================================
 */

import { apiClient } from '@/api/client';
import type { Job, JobFilterParams } from '../types/jobs.types';
import type { PaginatedResponse } from '@/types/api';

export const jobsApi = {
  /**
   * Fetches paginated list of job postings matching filter parameters.
   */
  getJobs: async (params?: JobFilterParams): Promise<PaginatedResponse<Job>> => {
    return apiClient<PaginatedResponse<Job>>('/jobs', {
      params: params as Record<string, string | number | boolean | undefined>,
    });
  },

  /**
   * Fetches detailed information for a specific job ID.
   */
  getJobById: async (id: string): Promise<Job> => {
    return apiClient<Job>(`/jobs/${id}`);
  },
};

