/**
 * ================================================================
 * COMPONENT: `EducationSection`
 * ================================================================
 *
 * PURPOSE:
 * Section card displaying candidate academic education history, degrees, and CGPA scores.
 *
 * FEATURES IMPLEMENTED:
 * - Academic degrees list rendering (`B.Tech`, `HSC`, etc.)
 * - Institution name, department branch, and graduation timeline
 * - CGPA score pill badge (`CGPA: 8.85 / 10.0`)
 * - Empty state fallback when no education entries exist
 *
 * PROPS:
 * - `education`: List of `Education` items
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { Education } from '@/types/profile';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { GraduationCap, Award, Calendar, BookOpen } from 'lucide-react';

export interface EducationSectionProps {
  education: Education[];
}

export const EducationSection = ({ education }: EducationSectionProps) => {
  return (
    <Card style={{ padding: '24px', width: '100%', marginBottom: '24px' }}>
      {/* Header */}
      <SectionHeader
        title="Education History"
        subtitle="Academic qualifications and university achievements"
        icon={<GraduationCap size={20} />}
      />

      {/* Academic Qualifications List or Empty State */}
      {education.length === 0 ? (
        <EmptyState
          title="No education entries added"
          description="Add your university, degree, and academic background."
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {education.map((edu) => (
            <div
              key={edu.id}
              style={{
                padding: '16px 20px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {/* Institution Title & CGPA Badge */}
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
                    {edu.institution}
                  </h3>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      marginTop: '4px',
                      fontSize: '14px',
                      color: 'var(--primary)',
                      fontWeight: 600,
                    }}
                  >
                    <span>{edu.degree}</span>
                    <span>•</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{edu.department}</span>
                  </div>
                </div>

                <Badge variant="primary" size="md" icon={<Award size={14} />}>
                  CGPA: {edu.cgpa} / {edu.maxCgpa}
                </Badge>
              </div>

              {/* Attendance Dates & Mode */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '16px',
                  fontSize: '13px',
                  color: 'var(--text-muted)',
                  borderTop: '1px border-subtle',
                  paddingTop: '8px',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Calendar size={14} />
                  {edu.startYear} – {edu.graduationYear}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <BookOpen size={14} /> Full-time Degree
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

