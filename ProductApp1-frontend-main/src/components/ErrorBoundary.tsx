/**
 * ================================================================
 * COMPONENT: `ErrorBoundary`
 * ================================================================
 *
 * PURPOSE:
 * Class component catching uncaught JavaScript errors in child component tree.
 *
 * FEATURES IMPLEMENTED:
 * - `getDerivedStateFromError` error state capture
 * - `componentDidCatch` error logger
 * - Custom fallback component support
 * - Default fallback UI with "Try Again" state reset
 *
 * PROPS:
 * - `children`: ReactNode tree to wrap and protect
 * - `fallback`: Optional custom fallback UI element
 *
 * HOW IT WORKS:
 * 1. Wraps application root in `__root.tsx`.
 * 2. If a child component throws, updates state to `hasError: true`.
 * 3. Displays error message card with reset button.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Button } from './ui/Button';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
  };

  // Static lifecycle method updating state when an error is thrown in a child component
  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  // Lifecycle callback for logging unhandled errors
  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in component tree:', error, errorInfo);
  }

  // Resets error boundary state to attempt component re-render
  private handleReset = () => {
    this.setState({ hasError: false, error: undefined });
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '300px',
            padding: '24px',
            textAlign: 'center',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
            margin: '24px',
          }}
        >
          <h2
            style={{
              fontSize: '20px',
              fontWeight: 600,
              color: 'var(--danger)',
              marginBottom: '8px',
            }}
          >
            Something went wrong
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
            {this.state.error?.message ||
              'An unexpected error occurred in the application context.'}
          </p>
          <Button variant="primary" onClick={this.handleReset}>
            Try Again
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}

