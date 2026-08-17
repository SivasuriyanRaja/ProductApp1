/**
 * ================================================================
 * COMPONENT: `EnvironmentCheck`
 * ================================================================
 *
 * PURPOSE:
 * Frontend proctoring & hardware compatibility simulation check card.
 *
 * FEATURES IMPLEMENTED:
 * - Automated 5-item check status cards (`Camera`, `Microphone`, `Screen Share`, `Browser`, `Network`)
 * - Simulated check sequence (`handleRunCheck` with 1200ms timeout simulation)
 * - Status badge rendering (`Pending` -> `Checking...` -> `Ready`)
 * - Explicit privacy disclaimer clarifying no real media streams are captured
 *
 * PROPS:
 * - `status`: `EnvironmentCheckStatus` object
 * - `onStatusChange`: Callback for updating environment readiness state
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active (Frontend Simulation).
 * ================================================================
 */

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { SectionHeader } from '@/components/ui/SectionHeader';
import {
  Camera,
  Mic,
  Monitor,
  Globe,
  Smartphone,
  CheckCircle2,
  Loader2,
  ShieldCheck,
} from 'lucide-react';
import type { EnvironmentCheckStatus, CheckState } from '../types/assessment';

interface EnvironmentCheckProps {
  status: EnvironmentCheckStatus;
  onStatusChange: (newStatus: EnvironmentCheckStatus) => void;
}

export const EnvironmentCheck = ({ status, onStatusChange }: EnvironmentCheckProps) => {
  const [isChecking, setIsChecking] = useState(false);

  // Simulates asynchronous device hardware checks with timeout
  const handleRunCheck = () => {
    setIsChecking(true);

    onStatusChange({
      camera: 'checking',
      microphone: 'checking',
      screenShare: 'checking',
      browser: 'checking',
      network: 'checking',
      overallStatus: 'checking',
    });

    setTimeout(() => {
      onStatusChange({
        camera: 'ready',
        microphone: 'ready',
        screenShare: 'ready',
        browser: 'ready',
        network: 'ready',
        overallStatus: 'ready',
      });
      setIsChecking(false);
    }, 1200);
  };

  // Helper for selecting status pill badge
  const getStatusBadge = (state: CheckState) => {
    switch (state) {
      case 'ready':
        return (
          <Badge variant="success" size="sm" icon={<CheckCircle2 size={12} />}>
            Ready
          </Badge>
        );
      case 'checking':
        return (
          <Badge variant="warning" size="sm" icon={<Loader2 size={12} className="animate-spin" />}>
            Checking...
          </Badge>
        );
      default:
        return <Badge variant="secondary" size="sm">Pending</Badge>;
    }
  };

  // Environment hardware checks definition array
  const checks = [
    { name: 'Camera Stream Check', icon: Camera, state: status.camera },
    { name: 'Microphone Sensitivity', icon: Mic, state: status.microphone },
    { name: 'Screen Share Permission', icon: Monitor, state: status.screenShare },
    { name: 'Browser & Device Compatibility', icon: Smartphone, state: status.browser },
    { name: 'Internet Connection Speed', icon: Globe, state: status.network },
  ];

  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <SectionHeader
        title="Environment Check Simulation"
        subtitle="Frontend permission simulation verifying device compatibility prior to assessment start"
        icon={<ShieldCheck size={20} />}
        badge={
          <Badge
            variant={status.overallStatus === 'ready' ? 'success' : 'primary'}
            size="md"
            icon={<ShieldCheck size={12} />}
          >
            {status.overallStatus === 'ready' ? 'Environment Ready' : 'Check Required'}
          </Badge>
        }
      />

      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
        Note: This is a frontend UI demonstration. No actual camera, microphone, or screen media streams are captured, recorded, or sent over the network.
      </p>

      {/* Checks Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px',
        }}
      >
        {checks.map((check) => {
          const IconComp = check.icon;
          return (
            <div
              key={check.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 16px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    padding: '8px',
                    borderRadius: '8px',
                    backgroundColor: check.state === 'ready' ? 'rgba(16, 185, 129, 0.15)' : 'var(--primary-subtle)',
                    color: check.state === 'ready' ? 'var(--success)' : 'var(--primary)',
                    display: 'flex',
                  }}
                >
                  <IconComp size={18} />
                </div>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {check.name}
                </span>
              </div>
              {getStatusBadge(check.state)}
            </div>
          );
        })}
      </div>

      {/* Action Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '4px' }}>
        <Button
          variant="primary"
          leftIcon={isChecking ? <Loader2 size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
          disabled={isChecking}
          onClick={handleRunCheck}
        >
          {isChecking ? 'Checking Environment...' : status.overallStatus === 'ready' ? 'Re-Run Environment Check' : 'Run Environment Check'}
        </Button>
      </div>
    </Card>
  );
};

