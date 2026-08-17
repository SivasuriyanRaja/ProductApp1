/**
 * ================================================================
 * FILE: src/types/auth.ts
 * ================================================================
 *
 * PURPOSE:
 * Shared TypeScript type interfaces for authentication sessions.
 *
 * INTERFACES CONTAINS:
 * - `UserSession`: Active user identity & session token envelope
 * - `AuthState`: High-level authentication state flags
 * ================================================================
 */

/**
 * BetterAuth session and user object structure returned by auth providers.
 */
export interface UserSession {
  user: {
    id: string;
    email: string;
    name?: string;
    image?: string;
    createdAt: string;
    updatedAt: string;
  };
  session: {
    id: string;
    userId: string;
    expiresAt: string;
    token: string;
  };
}

/**
 * Standardized client-side authentication state object.
 */
export interface AuthState {
  isAuthenticated: boolean;
  user: UserSession['user'] | null;
  isLoading: boolean;
}

