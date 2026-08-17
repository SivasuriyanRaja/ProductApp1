/**
 * ================================================================
 * FILE: src/lib/auth-client.ts
 * ================================================================
 *
 * PURPOSE:
 * Initializes BetterAuth React client for authentication handling.
 *
 * FEATURES CONFIGURED:
 * - Dynamic auth baseURL (`VITE_AUTH_BASE_URL` or `http://localhost:3000`)
 * - BetterAuth React hooks export (`useSession`, `signIn`, `signOut`, `signUp`)
 *
 * HOW IT WORKS:
 * 1. Calls `createAuthClient()` pointing to auth backend.
 * 2. Exports session state hooks and authentication method helpers.
 *
 * IMPLEMENTATION STATUS:
 * Configured & Active.
 * Note: Features currently incorporate guest access fallbacks for testing.
 * ================================================================
 */

import { createAuthClient } from 'better-auth/react';

// Create BetterAuth React client pointing to configured auth endpoint
export const authClient = createAuthClient({
  baseURL: import.meta.env.VITE_AUTH_BASE_URL || 'http://localhost:3000',
});

// Export authentication hook primitives and helper methods
export const { useSession, signIn, signOut, signUp } = authClient;

