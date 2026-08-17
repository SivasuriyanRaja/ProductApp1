/**
 * ================================================================
 * COMPONENT: `ProfessionalProfilesSection`
 * ================================================================
 *
 * PURPOSE:
 * Section card displaying candidate external professional links (LinkedIn, GitHub, Portfolio, LeetCode, HackerRank).
 *
 * FEATURES IMPLEMENTED:
 * - Brand-specific platform icon resolver (`getPlatformIcon` returning LinkedIn, GitHub, Code, Globe, Terminal icons)
 * - Platform title & username display (`arjun-v-nair-demo`, `350+ solved`)
 * - External navigation button (`LinkButton` with `ExternalLink`)
 *
 * PROPS:
 * - `profiles`: List of `ProfessionalProfile` items
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { ReactNode } from 'react';
import type { ProfessionalProfile } from '@/types/profile';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { LinkButton } from '@/components/ui/LinkButton';
import { GithubIcon, LinkedinIcon } from '@/components/ui/BrandIcons';
import {
  Globe,
  Code,
  Terminal,
  Share2,
  ExternalLink,
} from 'lucide-react';

export interface ProfessionalProfilesSectionProps {
  profiles: ProfessionalProfile[];
}

export const ProfessionalProfilesSection = ({
  profiles,
}: ProfessionalProfilesSectionProps) => {
  // Brand icon resolver matching platform string
  const getPlatformIcon = (platform: string): ReactNode => {
    const lower = platform.toLowerCase();
    if (lower.includes('linkedin')) return <LinkedinIcon style={{ fontSize: '18px', color: '#0a66c2' }} />;
    if (lower.includes('github')) return <GithubIcon style={{ fontSize: '18px' }} />;
    if (lower.includes('leetcode')) return <Code size={18} color="#ffa116" />;
    if (lower.includes('hackerrank')) return <Terminal size={18} color="#2ec866" />;
    if (lower.includes('portfolio')) return <Globe size={18} color="var(--primary)" />;
    return <Globe size={18} color="var(--accent)" />;
  };

  return (
    <Card style={{ padding: '24px', width: '100%', marginBottom: '24px' }}>
      {/* Header */}
      <SectionHeader
        title="Professional Profiles & Links"
        subtitle="Public developer profiles, portfolio, and coding platforms"
        icon={<Share2 size={20} />}
      />

      {/* Profiles Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
          gap: '12px',
        }}
      >
        {profiles.map((prof) => (
          <div
            key={prof.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '12px',
              padding: '14px 16px',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '10px',
              border: '1px solid var(--border-color)',
            }}
          >
            {/* Icon & Platform Info */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
              <div
                style={{
                  padding: '8px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-tertiary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {getPlatformIcon(prof.platform)}
              </div>

              <div style={{ minWidth: 0, flex: 1 }}>
                <span
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                  }}
                >
                  {prof.platform}
                </span>
                {prof.username && (
                  <span
                    style={{
                      display: 'block',
                      fontSize: '12px',
                      color: 'var(--text-muted)',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {prof.username}
                  </span>
                )}
              </div>
            </div>

            {/* Visit Link Button */}
            <LinkButton
              href={prof.url}
              variant="outline"
              size="sm"
              icon={<ExternalLink size={12} />}
              aria-label={`Open ${prof.platform} profile`}
            >
              Visit
            </LinkButton>
          </div>
        ))}
      </div>
    </Card>
  );
};

