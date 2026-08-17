/**
 * ================================================================
 * HOOKS: `useJobs` & `useJobDetails`
 * ================================================================
 *
 * PURPOSE:
 * Custom TanStack Query hooks for querying job opportunities and detailed job postings.
 *
 * HOOKS EXPORTED:
 * - `useJobs(params)`: Queries paginated job postings list (query key: `['jobs', params]`)
 * - `useJobDetails(id)`: Queries detailed job post info (query key: `['jobs', 'detail', id]`)
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useQuery } from '@tanstack/react-query';
import { jobsApi } from '../api/jobs.api';
import type { JobFilterParams } from '../types/jobs.types';

/**
 * Query hook for fetching job postings list.
 */
export function useJobs(params?: JobFilterParams) {
  return useQuery({
    queryKey: ['jobs', params],
    queryFn: () => jobsApi.getJobs(params),
  });
}

/**
 * Query hook for fetching job details by ID.
 */
export function useJobDetails(id: string) {
  return useQuery({
    queryKey: ['jobs', 'detail', id],
    queryFn: () => jobsApi.getJobById(id),
    enabled: !!id,
  });
}

