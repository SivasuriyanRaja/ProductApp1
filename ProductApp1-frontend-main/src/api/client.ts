/**
 * ================================================================
 * FILE: src/api/client.ts
 * ================================================================
 *
 * PURPOSE:
 * Central fetch-wrapper HTTP API client for backend communication.
 *
 * FEATURES IMPLEMENTED:
 * - Dynamic base URL resolution (`VITE_API_BASE_URL` or `/api` default)
 * - URL search query parameter formatting (`URLSearchParams`)
 * - Default JSON request & response headers (`application/json`)
 * - Unified HTTP status error handling (`ApiError` throw)
 * - HTTP 204 No Content response handling
 *
 * HOW IT WORKS:
 * 1. Appends endpoint path to `BASE_URL`.
 * 2. Formats query params if provided in options.
 * 3. Executes native `fetch()` request.
 * 4. Checks response status (`response.ok`).
 * 5. Converts JSON response body into strongly-typed TypeScript generics.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Integration-Ready.
 * Note: Feature hooks currently utilize mock fallback datasets when API is unreachable.
 * ================================================================
 */

import type { ApiError } from '@/types/api';

// Configurable backend base URL read from environment or defaulted to relative `/api`
const BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';

/**
 * Extended RequestInit interface supporting query parameter dictionaries.
 */
export interface RequestOptions extends RequestInit {
  params?: Record<string, string | number | boolean | undefined>;
}

/**
 * Universal async generic API client function for executing HTTP requests.
 *
 * @param endpoint - Relative endpoint path (e.g., '/auth/login' or 'jobs')
 * @param options - Request options including HTTP method, headers, body, and query params
 * @returns Parsed JSON response typed as generic `T`
 */
export async function apiClient<T>(endpoint: string, options: RequestOptions = {}): Promise<T> {
  const { params, headers: customHeaders, ...customOptions } = options;

  // Construct full target URL
  let url = `${BASE_URL}${endpoint.startsWith('/') ? endpoint : `/${endpoint}`}`;

  // Serialize query parameters if specified
  if (params) {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined) {
        searchParams.append(key, String(value));
      }
    });
    const queryString = searchParams.toString();
    if (queryString) {
      url += `?${queryString}`;
    }
  }

  // Standard JSON request headers
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  };

  // Perform HTTP fetch
  const response = await fetch(url, {
    headers: {
      ...defaultHeaders,
      ...customHeaders,
    },
    ...customOptions,
  });

  // Handle non-2xx response status codes
  if (!response.ok) {
    let errorData: any;
    try {
      errorData = await response.json();
    } catch {
      errorData = { message: response.statusText || 'An error occurred' };
    }

    const apiError: ApiError = {
      message: errorData.message || 'Request failed',
      code: errorData.code,
      status: response.status,
      details: errorData.details,
    };

    throw apiError;
  }

  // Return empty object for HTTP 204 No Content responses
  if (response.status === 204) {
    return {} as T;
  }

  // Return parsed JSON payload
  return response.json();
}

