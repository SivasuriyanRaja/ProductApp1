/**
 * ================================================================
 * COMPONENT: `RecommendedJobsSection`
 * ================================================================
 *
 * PURPOSE:
 * Section component displaying candidate job recommendations with client-side filter controls.
 *
 * FEATURES IMPLEMENTED:
 * - Dynamic select filter options extraction (`useMemo` over `jobs` list)
 * - 5 filter dropdown dimensions (`skill`, `district`, `experience`, `jobType`, `workMode`)
 * - Multi-criteria job filtering engine (`filteredJobs`)
 * - Filter reset functionality (`handleResetFilters`)
 * - Empty state fallback when no jobs match active filters
 *
 * STATE:
 * - `filters`: `JobFilterState` object
 *
 * PROPS:
 * - `jobs`: Recommended jobs list
 * - `onViewJobClick`: Click handler when candidate views job details
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useState, useMemo } from 'react';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { EmptyState } from '@/components/ui/EmptyState';
import { Button } from '@/components/ui/Button';
import { Briefcase, SearchX } from 'lucide-react';
import { JobFilters } from './JobFilters';
import { JobCard } from './JobCard';
import type { RecommendedJob, JobFilterState } from '../types/dashboard';
import type { SelectOption } from '@/components/ui/Select';

interface RecommendedJobsSectionProps {
  jobs: RecommendedJob[];
  onViewJobClick?: (job: RecommendedJob) => void;
}

export const RecommendedJobsSection = ({ jobs, onViewJobClick }: RecommendedJobsSectionProps) => {
  // Local state tracking active filter selections
  const [filters, setFilters] = useState<JobFilterState>({
    skill: '',
    district: '',
    experience: '',
    jobType: '',
    workMode: '',
  });

  // Extract unique skill options dynamically from available jobs
  const skillOptions: SelectOption[] = useMemo(() => {
    const allSkills = new Set<string>();
    jobs.forEach((j) => j.requiredSkills.forEach((s) => allSkills.add(s)));
    return [
      { label: 'All Skills', value: '' },
      ...Array.from(allSkills).map((s) => ({ label: s, value: s })),
    ];
  }, [jobs]);

  // Extract unique district location options
  const districtOptions: SelectOption[] = useMemo(() => {
    const allDistricts = new Set<string>();
    jobs.forEach((j) => allDistricts.add(j.district));
    return [
      { label: 'All Districts', value: '' },
      ...Array.from(allDistricts).map((d) => ({ label: d, value: d })),
    ];
  }, [jobs]);

  // Extract unique work mode options
  const workModeOptions: SelectOption[] = useMemo(() => {
    const allModes = new Set<string>();
    jobs.forEach((j) => allModes.add(j.workMode));
    return [
      { label: 'All Work Modes', value: '' },
      ...Array.from(allModes).map((m) => ({ label: m, value: m })),
    ];
  }, [jobs]);

  // Extract unique experience level options
  const experienceOptions: SelectOption[] = useMemo(() => {
    const allExp = new Set<string>();
    jobs.forEach((j) => allExp.add(j.experienceLevel));
    return [
      { label: 'All Experience Levels', value: '' },
      ...Array.from(allExp).map((e) => ({ label: e, value: e })),
    ];
  }, [jobs]);

  // Extract unique job type options
  const jobTypeOptions: SelectOption[] = useMemo(() => {
    const allTypes = new Set<string>();
    jobs.forEach((j) => allTypes.add(j.jobType));
    return [
      { label: 'All Job Types', value: '' },
      ...Array.from(allTypes).map((t) => ({ label: t, value: t })),
    ];
  }, [jobs]);

  // Filter change handler
  const handleFilterChange = (key: keyof JobFilterState, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  // Resets all filters back to default empty state
  const handleResetFilters = () => {
    setFilters({ skill: '', district: '', experience: '', jobType: '', workMode: '' });
  };

  const activeFilterCount = Object.values(filters).filter(Boolean).length;

  // Filter jobs based on active selections
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (filters.skill && !job.requiredSkills.includes(filters.skill)) {
        return false;
      }
      if (filters.district && job.district.toLowerCase() !== filters.district.toLowerCase()) {
        return false;
      }
      if (filters.workMode && job.workMode !== filters.workMode) {
        return false;
      }
      if (filters.experience && job.experienceLevel !== filters.experience) {
        return false;
      }
      if (filters.jobType && job.jobType !== filters.jobType) {
        return false;
      }
      return true;
    });
  }, [jobs, filters]);

  return (
    <section style={{ marginBottom: '32px' }}>
      {/* Section Header */}
      <SectionHeader
        title="Recommended Jobs"
        subtitle="Jobs matching your regional district, verified skills, work mode preference, and experience level"
        icon={<Briefcase size={20} />}
      />

      {/* Filter Controls Bar */}
      <JobFilters
        filters={filters}
        onFilterChange={handleFilterChange}
        onResetFilters={handleResetFilters}
        skillOptions={skillOptions}
        districtOptions={districtOptions}
        experienceOptions={experienceOptions}
        jobTypeOptions={jobTypeOptions}
        workModeOptions={workModeOptions}
        activeFilterCount={activeFilterCount}
      />

      {/* Filtered Jobs Grid or Empty State */}
      {filteredJobs.length > 0 ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '16px',
          }}
        >
          {filteredJobs.map((job) => (
            <JobCard key={job.id} job={job} onViewJobClick={onViewJobClick} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<SearchX size={32} />}
          title="No jobs found matching your filters"
          description="Try broadening your skill or district selections to see more available job openings."
          action={
            <Button variant="secondary" size="sm" onClick={handleResetFilters}>
              Reset Job Filters
            </Button>
          }
        />
      )}
    </section>
  );
};

