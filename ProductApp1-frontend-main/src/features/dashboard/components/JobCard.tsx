/**
 * ================================================================
 * COMPONENT: `JobCard`
 * ================================================================
 *
 * PURPOSE:
 * Individual job recommendation card component.
 *
 * FEATURES IMPLEMENTED:
 * - Match percentage badge display (`94% Match`)
 * - Company title, location, work mode (`On-site` / `Remote` / `Hybrid`), and salary range
 * - Required skills badge tags
 * - "View Job" CTA trigger callback (`onViewJobClick`)
 *
 * PROPS:
 * - `job`: `RecommendedJob` object
 * - `onViewJobClick`: Click handler function
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { MapPin, Briefcase, Clock, IndianRupee, Sparkles, Building2, Laptop, Layers } from 'lucide-react';
import type { RecommendedJob } from '../types/dashboard';

interface JobCardProps {
  job: RecommendedJob;
  onViewJobClick?: (job: RecommendedJob) => void;
}

export const JobCard = ({ job, onViewJobClick }: JobCardProps) => {
  // Selects icon based on work mode property
  const getWorkModeIcon = (mode: RecommendedJob['workMode']) => {
    switch (mode) {
      case 'Remote':
        return <Laptop size={14} style={{ color: 'var(--accent)' }} />;
      case 'Hybrid':
        return <Layers size={14} style={{ color: 'var(--warning)' }} />;
      case 'On-site':
      default:
        return <Building2 size={14} style={{ color: 'var(--primary)' }} />;
    }
  };

  return (
    <Card
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        height: '100%',
        transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      }}
    >
      {/* Header Title & Match Badge */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '12px' }}>
        <div>
          <h4
            style={{
              fontSize: '16px',
              fontWeight: 700,
              color: 'var(--text-primary)',
              margin: '0 0 4px 0',
              lineHeight: 1.3,
            }}
          >
            {job.title}
          </h4>
          <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)' }}>
            {job.company}
          </span>
        </div>

        {/* AI Skill Match Badge */}
        <Badge variant="success" size="md" icon={<Sparkles size={12} />}>
          {job.matchPercentage}% Match
        </Badge>
      </div>

      {/* Metadata Badges & Icons */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '13px', color: 'var(--text-muted)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <MapPin size={14} style={{ color: 'var(--primary)' }} />
          <span>{job.district} • {job.location}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {getWorkModeIcon(job.workMode)}
          <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{job.workMode}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Briefcase size={14} />
          <span>{job.experienceLevel}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Clock size={14} />
          <span>{job.jobType}</span>
        </div>

        {job.salary && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-primary)', fontWeight: 600 }}>
            <IndianRupee size={14} style={{ color: 'var(--success)' }} />
            <span>{job.salary}</span>
          </div>
        )}
      </div>

      {/* Required Skills Badges */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '2px' }}>
        {job.requiredSkills.map((skill) => (
          <Badge key={skill} variant="secondary" size="sm">
            {skill}
          </Badge>
        ))}
      </div>

      {/* Footer Posted Timestamp & View Job Button */}
      <div style={{ marginTop: 'auto', paddingTop: '10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-subtle)' }}>
        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Posted {job.postedDate}</span>
        <Button variant="outline" size="sm" onClick={() => onViewJobClick?.(job)}>
          View Job
        </Button>
      </div>
    </Card>
  );
};
