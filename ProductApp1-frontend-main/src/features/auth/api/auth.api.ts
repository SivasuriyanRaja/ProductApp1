/**
 * ================================================================
 * API: Authentication Endpoints (`auth.api.ts`)
 * ================================================================
 *
 * PURPOSE:
 * REST API client layer wrapping backend authentication endpoints.
 *
 * METHODS IMPLEMENTED:
 * - `authApi.login(credentials)`: POST `/auth/login`
 * - `authApi.register(payload)`: POST `/auth/register`
 * - `authApi.getCurrentSession()`: GET `/auth/me`
 *
 * CONNECTED HOOK:
 * Consumed by `useAuth` custom hook in `src/features/auth/hooks/useAuth.ts`.
 *
 * IMPLEMENTATION STATUS:
 * Integration-Ready API Client.
 * Note: When API is offline, `useAuth` gracefully falls back to guest mode access.
 * ================================================================
 */

import { apiClient } from '@/api/client';
import type { LoginCredentials, RegisterPayload } from '../types/auth.types';
import type { UserSession } from '@/types/auth';

export const authApi = {
  /**
   * Authenticates job seeker credentials against backend `/auth/login`.
   */
  login: async (credentials: LoginCredentials): Promise<UserSession> => {
    return apiClient<UserSession>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  /**
   * Registers new candidate account at backend `/auth/register`.
   */
  register: async (payload: RegisterPayload): Promise<UserSession> => {
    return apiClient<UserSession>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  /**
   * Fetches active user session details from backend `/auth/me`.
   */
  getCurrentSession: async (): Promise<UserSession> => {
    return apiClient<UserSession>('/auth/me');
  },
};

