/**
 * ================================================================
 * COMPONENT: `ExperienceSection`
 * ================================================================
 *
 * PURPOSE:
 * Section card displaying work history, internship experience, and key achievements.
 *
 * FEATURES IMPLEMENTED:
 * - Work experience cards (`Role title`, `Company`, `Location`, `Date range`)
 * - "Current Role" success pill badge for active positions (`isCurrent`)
 * - Key achievement bullet points (`achievements` array with `CheckCircle` icon)
 * - Empty state fallback when no experience entries exist
 *
 * PROPS:
 * - `experience`: List of `Experience` items
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { Experience } from '@/types/profile';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';

export interface ExperienceSectionProps {
  experience: Experience[];
}

export const ExperienceSection = ({ experience }: ExperienceSectionProps) => {
  return (
    <Card style={{ padding: '24px', width: '100%', marginBottom: '24px' }}>
      {/* Header */}
      <SectionHeader
        title="Work & Internship Experience"
        subtitle="Professional history, roles, and project leadership"
        icon={<Briefcase size={20} />}
      />

      {/* Experience History List or Empty State */}
      {experience.length === 0 ? (
        <EmptyState
          title="No work experience listed"
          description="Add internships, freelance work, or open-source roles."
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {experience.map((exp) => (
            <div
              key={exp.id}
              style={{
                position: 'relative',
                padding: '20px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {/* Role Title & Current Position Badge */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  flexWrap: 'wrap',
                  gap: '12px',
                }}
              >
                <div>
                  <h3 style={{ fontSize: '16px', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {exp.role}
                  </h3>
                  <div
                    style={{
                      fontSize: '14px',
                      fontWeight: 600,
                      color: 'var(--primary)',
                      marginTop: '2px',
                    }}
                  >
                    {exp.company}
                  </div>
                </div>

                {exp.isCurrent ? (
                  <Badge variant="success" size="sm">
                    Current Role
                  </Badge>
                ) : null}
              </div>

              {/* Dates & Location Metadata */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  fontSize: '13px',
                  color: 'var(--text-muted)',
                  flexWrap: 'wrap',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} />
                  {exp.startDate} – {exp.endDate || 'Present'}
                </span>
                {exp.location && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} />
                    {exp.location}
                  </span>
                )}
              </div>

              {/* Description */}
              <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                {exp.description}
              </p>

              {/* Key Achievements Bullet Points */}
              {exp.achievements && exp.achievements.length > 0 && (
                <ul
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '6px',
                    margin: 0,
                    paddingLeft: 0,
                    listStyle: 'none',
                  }}
                >
                  {exp.achievements.map((item, idx) => (
                    <li
                      key={idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        fontSize: '13px',
                        color: 'var(--text-primary)',
                      }}
                    >
                      <CheckCircle
                        size={14}
                        style={{ color: 'var(--success)', marginTop: '3px', flexShrink: 0 }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

