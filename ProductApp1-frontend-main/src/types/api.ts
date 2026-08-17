/**
 * ================================================================
 * FILE: src/types/api.ts
 * ================================================================
 *
 * PURPOSE:
 * TypeScript type interfaces for API HTTP response envelopes and errors.
 *
 * INTERFACES CONTAINS:
 * - `ApiResponse<T>`: Standard generic backend response wrapper
 * - `ApiError`: Standardized error representation
 * - `PaginatedResponse<T>`: Paginated list envelope
 * ================================================================
 */

/**
 * Generic API success response envelope structure.
 */
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
  status: number;
}

/**
 * Standardized API error payload structure thrown by client fetcher.
 */
export interface ApiError {
  message: string;
  code?: string;
  status?: number;
  details?: Record<string, unknown>;
}

/**
 * Generic paginated list response wrapper structure.
 */
export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}

