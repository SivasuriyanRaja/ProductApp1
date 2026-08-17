/**
 * ================================================================
 * COMPONENT: `AssessmentInstructions`
 * ================================================================
 *
 * PURPOSE:
 * Guidelines and rules card displayed before candidate starts skill assessment.
 *
 * FEATURES IMPLEMENTED:
 * - Pre-test preparation checklist card
 * - During-test rules and timer warnings card
 * - Visual icons (`CheckCircle2`, `ShieldAlert`) and warning badge
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { FileText, ShieldAlert, CheckCircle2, AlertCircle } from 'lucide-react';

export const AssessmentInstructions = () => {
  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Section Header */}
      <SectionHeader
        title="Assessment Instructions & Rules"
        subtitle="Please review these essential guidelines before initiating your assessment session"
        icon={<FileText size={20} />}
        badge={
          <Badge variant="warning" size="md" icon={<AlertCircle size={12} />}>
            Frontend Demonstration
          </Badge>
        }
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
        }}
      >
        {/* Before Starting Checklist Card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CheckCircle2 size={18} style={{ color: 'var(--success)' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Before Starting the Test
            </h4>
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Ensure you have a stable internet connection and adequate battery power.
            </li>
            <li style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Find a quiet environment free from external distractions.
            </li>
            <li style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Complete the automated Environment Check to verify session readiness.
            </li>
            <li style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Do not close your browser tab during the active assessment session.
            </li>
          </ul>
        </div>

        {/* During Test Session Guidelines Card */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShieldAlert size={18} style={{ color: 'var(--primary)' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              During the Test Session
            </h4>
          </div>
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Each question has one single correct answer option.
            </li>
            <li style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Use the question navigator to move freely between questions or mark for review.
            </li>
            <li style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              The timer will count down continuously until submission or expiration.
            </li>
            <li style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
              Unanswered questions will receive 0 marks upon auto-submission at 00:00.
            </li>
          </ul>
        </div>
      </div>
    </Card>
  );
};

