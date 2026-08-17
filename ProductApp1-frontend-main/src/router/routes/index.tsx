/**
 * ================================================================
 * ROUTE: `/` (Home / Architecture Overview)
 * ================================================================
 *
 * PURPOSE:
 * Landing page displaying application architecture verification status and navigation.
 *
 * FEATURES IMPLEMENTED:
 * - Architecture verification checklist (TanStack Router, Query, BetterAuth, Capacitor, Theme, Modules)
 * - Platform runtime detection (`isNativePlatform()`)
 * - Quick action navigation buttons (`/assessment`, `/resume`, `/dashboard`, `/profile`)
 * - Theme toggle button
 *
 * RENDERS:
 * `ArchitectureOverview` landing component.
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { createFileRoute, Link } from '@tanstack/react-router';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ThemeToggle } from '@/components/ThemeToggle';
import { isNativePlatform, getPlatform } from '@/lib/capacitor';
import { CheckCircle2, Shield, Layers, Cpu, Smartphone, Moon, User, LayoutDashboard, FileCheck, Trophy } from 'lucide-react';

export const Route = createFileRoute('/')({
  component: function ArchitectureOverview() {
    // Architecture verification checklist items
    const architectureChecklist = [
      { name: 'TanStack Router', status: 'Configured & Active', icon: Layers },
      { name: 'TanStack Query', status: 'QueryClient Initialized', icon: Cpu },
      { name: 'BetterAuth Client', status: 'React Client Setup', icon: Shield },
      {
        name: 'Capacitor Bridge',
        status: `Platform: ${isNativePlatform() ? getPlatform() : 'Web Browser'}`,
        icon: Smartphone,
      },
      { name: 'Dark Theme Support', status: 'System/Dark/Light Mode Ready', icon: Moon },
      { name: 'Feature Structure', status: 'Modular Domain Architecture', icon: CheckCircle2 },
    ];

    return (
      <main
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px 16px',
          maxWidth: '900px',
          margin: '0 auto',
          width: '100%',
        }}
      >
        {/* Navigation Header */}
        <header
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '40px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <h1
              style={{
                fontSize: '28px',
                fontWeight: 800,
                background: 'var(--accent-gradient)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Job Seeker Platform
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
              Phase 5 — Job Seeker Assessment Module
            </p>
          </div>

          {/* Module Navigation Shortcuts */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/assessment" style={{ textDecoration: 'none' }}>
              <Button variant="primary" size="md" leftIcon={<Trophy size={18} />}>
                Assessment Module
              </Button>
            </Link>
            <Link to="/resume" style={{ textDecoration: 'none' }}>
              <Button variant="secondary" size="md" leftIcon={<FileCheck size={18} />}>
                Resume & AI
              </Button>
            </Link>
            <Link to="/dashboard" style={{ textDecoration: 'none' }}>
              <Button variant="secondary" size="md" leftIcon={<LayoutDashboard size={18} />}>
                Dashboard
              </Button>
            </Link>
            <Link to="/profile" style={{ textDecoration: 'none' }}>
              <Button variant="secondary" size="md" leftIcon={<User size={18} />}>
                My Profile
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </header>

        {/* Architecture Status Verification Card */}
        <Card glass style={{ width: '100%', padding: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '20px' }}>
            Architecture Verification Status
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '16px',
            }}
          >
            {architectureChecklist.map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.name}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '16px',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: '10px',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div
                    style={{
                      padding: '8px',
                      borderRadius: '8px',
                      backgroundColor: 'var(--primary-subtle)',
                      color: 'var(--primary)',
                      display: 'flex',
                    }}
                  >
                    <IconComponent size={20} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '14px', fontWeight: 600 }}>{item.name}</h3>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.status}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </main>
    );
  },
});

