/**
 * ================================================================
 * FILE: src/api/query-client.ts
 * ================================================================
 *
 * PURPOSE:
 * Instantiates global TanStack Query Client for managing server state.
 *
 * FEATURES CONFIGURED:
 * - Default query stale time (5 minutes)
 * - Cache garbage collection time (15 minutes)
 * - Smart retry logic (bypasses retries for 401/403 auth errors)
 * - Window focus refetch disabling to prevent unwanted refetches
 * - Mutation default retry policies (retry: false)
 *
 * HOW IT WORKS:
 * 1. Imported by `src/router/routes/__root.tsx`.
 * 2. Passed to `<QueryClientProvider client={queryClient}>`.
 * 3. Handles caching, background updates, and stale state for feature hooks.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { QueryClient } from '@tanstack/react-query';

// Configure global TanStack QueryClient with default caching & retry policies
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // Data remains fresh for 5 minutes
      gcTime: 1000 * 60 * 15, // Unused cached data garbage collected after 15 minutes
      retry: (failureCount, error: any) => {
        // Do not retry on authentication or authorization failures
        if (error?.status === 401 || error?.status === 403) return false;
        return failureCount < 2; // Retry failed network requests up to 2 times
      },
      refetchOnWindowFocus: false, // Prevent automated refetching on browser window focus
    },
    mutations: {
      retry: false, // Fail mutations immediately without automatic retries
    },
  },
});

