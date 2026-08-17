/**
 * ================================================================
 * COMPONENT: `ProjectsSection`
 * ================================================================
 *
 * PURPOSE:
 * Section card displaying portfolio projects, GitHub repository links, and tech stack tags.
 *
 * FEATURES IMPLEMENTED:
 * - Portfolio project cards (`Name`, `Date range`, `Description`)
 * - GitHub Repository button (`LinkButton` with `GithubIcon`)
 * - Live Demo button (`LinkButton` with `ExternalLink`)
 * - Tech stack pill tags (`React`, `TypeScript`, `Vite`, etc.)
 * - Empty state fallback when no projects exist
 *
 * PROPS:
 * - `projects`: List of `Project` items
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { Project } from '@/types/profile';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { LinkButton } from '@/components/ui/LinkButton';
import { EmptyState } from '@/components/ui/EmptyState';
import { GithubIcon } from '@/components/ui/BrandIcons';
import { Code2, ExternalLink, Calendar } from 'lucide-react';

export interface ProjectsSectionProps {
  projects: Project[];
}

export const ProjectsSection = ({ projects }: ProjectsSectionProps) => {
  return (
    <Card style={{ padding: '24px', width: '100%', marginBottom: '24px' }}>
      {/* Header */}
      <SectionHeader
        title="Featured Projects"
        subtitle="Key engineering projects, web apps, and code contributions"
        icon={<Code2 size={20} />}
      />

      {/* Projects List or Empty State */}
      {projects.length === 0 ? (
        <EmptyState
          title="No projects showcase yet"
          description="Add your key software projects, repositories, and live demos."
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {projects.map((project) => (
            <div
              key={project.id}
              style={{
                padding: '20px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
              }}
            >
              {/* Title & Action Links */}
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
                    {project.name}
                  </h3>
                  {(project.startDate || project.endDate) && (
                    <span
                      style={{
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        marginTop: '2px',
                      }}
                    >
                      <Calendar size={12} />
                      {project.startDate} {project.endDate ? `– ${project.endDate}` : ''}
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {project.githubUrl && (
                    <LinkButton
                      href={project.githubUrl}
                      variant="outline"
                      size="sm"
                      icon={<GithubIcon style={{ fontSize: '14px' }} />}
                    >
                      Code Repository
                    </LinkButton>
                  )}
                  {project.liveDemoUrl && (
                    <LinkButton
                      href={project.liveDemoUrl}
                      variant="primary"
                      size="sm"
                      icon={<ExternalLink size={14} />}
                    >
                      Live Demo
                    </LinkButton>
                  )}
                </div>
              </div>

              {/* Description */}
              <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--text-secondary)' }}>
                {project.description}
              </p>

              {/* Technology Tags */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '4px' }}>
                {project.technologies.map((tech) => (
                  <Badge key={tech} variant="secondary" size="sm">
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
};

