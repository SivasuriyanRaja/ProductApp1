/**
 * ================================================================
 * FILE: src/features/auth/types/auth.types.ts
 * ================================================================
 *
 * PURPOSE:
 * TypeScript type definitions for authentication request payloads.
 * ================================================================
 */

/**
 * Login form credentials payload passed to `authApi.login`.
 */
export interface LoginCredentials {
  email: string;
  password?: string;
}

/**
 * Registration form payload passed to `authApi.register`.
 */
export interface RegisterPayload {
  email: string;
  password?: string;
  name: string;
}

