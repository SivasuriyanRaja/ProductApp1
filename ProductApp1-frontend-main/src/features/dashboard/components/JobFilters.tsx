/**
 * ================================================================
 * COMPONENT: `JobFilters`
 * ================================================================
 *
 * PURPOSE:
 * Filter controls bar component for filtering recommended jobs on candidate dashboard.
 *
 * FEATURES IMPLEMENTED:
 * - 5 dynamic filter dropdowns (`Skills`, `District`, `Work Mode`, `Experience`, `Job Type`)
 * - Clear filters button with active filter counter badge (`Clear Filters (2)`)
 * - Accessible `aria-label` tags on all selects
 *
 * PROPS:
 * - `filters`: `JobFilterState` object
 * - `onFilterChange`: Change handler function for updating filter state
 * - `onResetFilters`: Click handler function for clearing filters
 * - `activeFilterCount`: Total active non-empty filters count
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Select, type SelectOption } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { FilterX } from 'lucide-react';
import type { JobFilterState } from '../types/dashboard';

interface JobFiltersProps {
  filters: JobFilterState;
  onFilterChange: (key: keyof JobFilterState, value: string) => void;
  onResetFilters: () => void;
  skillOptions: SelectOption[];
  districtOptions: SelectOption[];
  experienceOptions: SelectOption[];
  jobTypeOptions: SelectOption[];
  workModeOptions: SelectOption[];
  activeFilterCount: number;
}

export const JobFilters = ({
  filters,
  onFilterChange,
  onResetFilters,
  skillOptions,
  districtOptions,
  experienceOptions,
  jobTypeOptions,
  workModeOptions,
  activeFilterCount,
}: JobFiltersProps) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        padding: '16px',
        backgroundColor: 'var(--bg-secondary)',
        borderRadius: '12px',
        border: '1px solid var(--border-color)',
        marginBottom: '20px',
      }}
    >
      {/* Responsive Grid of Select Dropdowns */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: '12px',
          alignItems: 'end',
        }}
      >
        <Select
          label="Skills"
          value={filters.skill}
          options={skillOptions}
          onChange={(e) => onFilterChange('skill', e.target.value)}
          aria-label="Filter jobs by skills"
        />

        <Select
          label="District / Location"
          value={filters.district}
          options={districtOptions}
          onChange={(e) => onFilterChange('district', e.target.value)}
          aria-label="Filter jobs by district"
        />

        <Select
          label="Work Mode"
          value={filters.workMode}
          options={workModeOptions}
          onChange={(e) => onFilterChange('workMode', e.target.value)}
          aria-label="Filter jobs by work mode"
        />

        <Select
          label="Experience"
          value={filters.experience}
          options={experienceOptions}
          onChange={(e) => onFilterChange('experience', e.target.value)}
          aria-label="Filter jobs by experience"
        />

        <Select
          label="Job Type"
          value={filters.jobType}
          options={jobTypeOptions}
          onChange={(e) => onFilterChange('jobType', e.target.value)}
          aria-label="Filter jobs by job type"
        />
      </div>

      {/* Clear Active Filters Button */}
      {activeFilterCount > 0 && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '4px' }}>
          <Button
            variant="outline"
            size="sm"
            leftIcon={<FilterX size={14} />}
            onClick={onResetFilters}
          >
            Clear Filters ({activeFilterCount})
          </Button>
        </div>
      )}
    </div>
  );
};

