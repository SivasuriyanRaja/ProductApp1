/**
 * ================================================================
 * COMPONENT: `AIResumeAnalysis`
 * ================================================================
 *
 * PURPOSE:
 * Structured UI card displaying candidate profile sections extracted by AI resume parser.
 *
 * FEATURES IMPLEMENTED:
 * - Candidate profile summary header card (`User` icon)
 * - Extracted Skills grid (`Cpu` icon with verified tags)
 * - Extracted Education card (`GraduationCap` icon)
 * - Extracted Projects card (`Code2` icon)
 * - Extracted Work Experience & Certifications card (`Briefcase` & `Award` icons)
 *
 * PROPS:
 * - `data`: `ResumeExtractedData` object
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Cpu, User, GraduationCap, Code2, Briefcase, Award, CheckCircle2 } from 'lucide-react';
import type { ResumeExtractedData } from '../types/resume';

interface AIResumeAnalysisProps {
  data: ResumeExtractedData;
}

export const AIResumeAnalysis = ({ data }: AIResumeAnalysisProps) => {
  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <SectionHeader
        title="AI Analysis Preview"
        subtitle="Sample extracted sections & structural elements detected by the AI parser"
        icon={<Cpu size={20} />}
        badge={
          <Badge variant="primary" size="md" icon={<CheckCircle2 size={12} />}>
            Extracted Successfully
          </Badge>
        }
      />

      {/* Candidate Profile Overview */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          padding: '16px',
          backgroundColor: 'var(--bg-secondary)',
          borderRadius: '12px',
          border: '1px solid var(--border-color)',
        }}
      >
        <div
          style={{
            padding: '10px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-subtle)',
            color: 'var(--primary)',
            display: 'flex',
          }}
        >
          <User size={22} />
        </div>

        <div>
          <h3 style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
            {data.personalInfo.fullName}
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '2px 0 0 0' }}>
            {data.personalInfo.role} • {data.personalInfo.location}
          </p>
        </div>
      </div>

      {/* Grid of Extracted Sections */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '16px',
        }}
      >
        {/* 1. Skills Detected */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Cpu size={18} style={{ color: 'var(--primary)' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Skills Detected ({data.skills.length})
            </h4>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {data.skills.map((skill) => (
              <Badge key={skill.id} variant="secondary" size="sm">
                {skill.name} {skill.isVerified ? '✓' : ''}
              </Badge>
            ))}
          </div>
        </div>

        {/* 2. Education */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <GraduationCap size={18} style={{ color: 'var(--primary)' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Education
            </h4>
          </div>
          {data.education.map((edu) => (
            <div key={edu.id} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                {edu.degree} — {edu.department}
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {edu.institution} ({edu.startYear} - {edu.graduationYear}) • CGPA: {edu.cgpa}/{edu.maxCgpa}
              </span>
            </div>
          ))}
        </div>

        {/* 3. Key Projects */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Code2 size={18} style={{ color: 'var(--primary)' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Key Projects ({data.projects.length})
            </h4>
          </div>
          {data.projects.slice(0, 2).map((proj) => (
            <div key={proj.id} style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                {proj.name}
              </span>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.4 }}>
                {proj.description.length > 90 ? proj.description.slice(0, 90) + '...' : proj.description}
              </p>
            </div>
          ))}
        </div>

        {/* 4. Experience & Certificates */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            padding: '16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '12px',
            border: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Briefcase size={18} style={{ color: 'var(--primary)' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Experience & Certifications
            </h4>
          </div>
          {data.experience.length > 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                {data.experience[0].role} at {data.experience[0].company}
              </span>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {data.experience[0].startDate} - {data.experience[0].endDate}
              </span>
            </div>
          )}
          {data.certificates.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
              <Award size={14} style={{ color: 'var(--warning)' }} />
              <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                {data.certificates.length} Certifications Extracted
              </span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

