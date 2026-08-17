/**
 * ================================================================
 * COMPONENT: `CertificatesSection`
 * ================================================================
 *
 * PURPOSE:
 * Section card displaying verified professional certifications, AWS/Meta credentials, and issue dates.
 *
 * FEATURES IMPLEMENTED:
 * - Certification card grid (`Certification Name`, `Issuing Organization`, `Issue Date`)
 * - External credential verification link button (`LinkButton` with `ExternalLink`)
 * - Empty state fallback when no certificates exist
 *
 * PROPS:
 * - `certificates`: List of `Certificate` items
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { Certificate } from '@/types/profile';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LinkButton } from '@/components/ui/LinkButton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Award, ExternalLink, Calendar, Building2 } from 'lucide-react';

export interface CertificatesSectionProps {
  certificates: Certificate[];
}

export const CertificatesSection = ({ certificates }: CertificatesSectionProps) => {
  return (
    <Card style={{ padding: '24px', width: '100%', marginBottom: '24px' }}>
      {/* Header */}
      <SectionHeader
        title="Certifications & Badges"
        subtitle="Verified professional certifications and industry credentials"
        icon={<Award size={20} />}
      />

      {/* Certifications Grid or Empty State */}
      {certificates.length === 0 ? (
        <EmptyState
          title="No certifications added"
          description="Upload certificates from Coursera, AWS, Meta, or offline workshops."
        />
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '16px',
          }}
        >
          {certificates.map((cert) => (
            <div
              key={cert.id}
              style={{
                padding: '16px 18px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '12px',
              }}
            >
              {/* Title & Organization */}
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)' }}>
                  {cert.name}
                </h3>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    fontSize: '13px',
                    color: 'var(--primary)',
                    fontWeight: 600,
                    marginTop: '4px',
                  }}
                >
                  <Building2 size={14} />
                  <span>{cert.issuingOrganization}</span>
                </div>
              </div>

              {/* Issue Date & Verify Link */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  borderTop: '1px solid var(--border-color)',
                  paddingTop: '10px',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={13} />
                  Issued {cert.issueDate}
                </span>

                {cert.credentialUrl && (
                  <LinkButton
                    href={cert.credentialUrl}
                    variant="ghost"
                    size="sm"
                    icon={<ExternalLink size={12} />}
                  >
                    Verify
                  </LinkButton>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

