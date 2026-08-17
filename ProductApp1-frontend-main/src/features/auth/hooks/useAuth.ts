/**
 * ================================================================
 * HOOK: `useAuth`
 * ================================================================
 *
 * PURPOSE:
 * Custom TanStack Query hook managing candidate authentication state, session fetching, and auth mutations.
 *
 * FEATURES IMPLEMENTED:
 * - Session query (`getCurrentSession` via query key `['auth', 'session']`)
 * - Login mutation (`loginMutation`)
 * - Registration mutation (`registerMutation`)
 * - Automatic query cache updates on successful login/registration (`setQueryData`)
 *
 * RETURNS:
 * - `session`: Active `UserSession` object or undefined
 * - `user`: Candidate user object or null
 * - `isLoading`: Boolean query loading state
 * - `isAuthenticated`: Boolean authentication flag (`!!session?.user`)
 * - `login`: Async login function trigger
 * - `register`: Async registration function trigger
 * - `isLoggingIn`: Boolean login pending status
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authApi } from '../api/auth.api';
import type { LoginCredentials, RegisterPayload } from '../types/auth.types';

export const AUTH_QUERY_KEY = ['auth', 'session'];

export function useAuth() {
  const queryClient = useQueryClient();

  // Query hook for fetching current session details from /auth/me
  const sessionQuery = useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: authApi.getCurrentSession,
    staleTime: 1000 * 60 * 10, // Cache session for 10 minutes
    retry: false,
  });

  // Mutation hook for processing candidate login
  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authApi.login(credentials),
    onSuccess: (data) => {
      // Update session query cache immediately on successful login
      queryClient.setQueryData(AUTH_QUERY_KEY, data);
    },
  });

  // Mutation hook for candidate registration
  const registerMutation = useMutation({
    mutationFn: (payload: RegisterPayload) => authApi.register(payload),
    onSuccess: (data) => {
      // Update session query cache immediately on successful registration
      queryClient.setQueryData(AUTH_QUERY_KEY, data);
    },
  });

  return {
    session: sessionQuery.data,
    user: sessionQuery.data?.user ?? null,
    isLoading: sessionQuery.isLoading,
    isAuthenticated: !!sessionQuery.data?.user,
    login: loginMutation.mutateAsync,
    register: registerMutation.mutateAsync,
    isLoggingIn: loginMutation.isPending,
  };
}

