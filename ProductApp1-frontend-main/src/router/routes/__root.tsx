/**
 * ================================================================
 * ROUTE: Root Layout (`__root.tsx`)
 * ================================================================
 *
 * PURPOSE:
 * Master root layout route wrapping every page in the application.
 *
 * FEATURES IMPLEMENTED:
 * - Global Theme Provider (`ThemeProvider`)
 * - Global TanStack Query Provider (`QueryClientProvider`)
 * - Global React Error Boundary (`ErrorBoundary`)
 * - Persistent root layout container with CSS custom properties
 * - TanStack Query Devtools (`ReactQueryDevtools`)
 *
 * RENDERS:
 * `<Outlet />` - Renders active child route view dynamically.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { createRootRoute, Outlet } from '@tanstack/react-router';
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { queryClient } from '@/api/query-client';
import { ThemeProvider } from '@/hooks/useTheme';
import { ErrorBoundary } from '@/components/ErrorBoundary';

export const Route = createRootRoute({
  component: function RootComponent() {
    return (
      // Theme Provider handles dark/light CSS variables
      <ThemeProvider>
        {/* Server state query client provider */}
        <QueryClientProvider client={queryClient}>
          {/* React error boundary catches uncaught component crashes */}
          <ErrorBoundary>
            <div
              style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-primary)',
              }}
            >
              {/* Dynamic child route outlet */}
              <Outlet />
            </div>
          </ErrorBoundary>
          {/* Devtools helper for inspecting query cache */}
          <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>
      </ThemeProvider>
    );
  },
});

