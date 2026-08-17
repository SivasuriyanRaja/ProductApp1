/**
 * ================================================================
 * COMPONENT: `SkillsSection`
 * ================================================================
 *
 * PURPOSE:
 * Section card displaying technical skills inventory grouped by domain category.
 *
 * FEATURES IMPLEMENTED:
 * - Skill categories grouping (`Frontend`, `Backend`, `Languages`, `Database`, etc.)
 * - Verified skill checkmark icon (`CheckCircle2` with verification source tooltip)
 * - Level badge rating pill (`Expert`, `Advanced`, `Intermediate`, `Beginner`)
 * - Total verified count badge in section header (`ShieldCheck`)
 *
 * PROPS:
 * - `skills`: List of `Skill` items
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { Skill } from '@/types/profile';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Badge } from '@/components/ui/Badge';
import { EmptyState } from '@/components/ui/EmptyState';
import { Cpu, CheckCircle2, ShieldCheck } from 'lucide-react';

export interface SkillsSectionProps {
  skills: Skill[];
}

export const SkillsSection = ({ skills }: SkillsSectionProps) => {
  // Returns badge color variant based on proficiency level
  const getLevelVariant = (level: string) => {
    switch (level) {
      case 'Expert':
        return 'success';
      case 'Advanced':
        return 'primary';
      case 'Intermediate':
        return 'warning';
      default:
        return 'secondary';
    }
  };

  // Group skills by category
  const categories = Array.from(new Set(skills.map((s) => s.category || 'General')));

  return (
    <Card style={{ padding: '24px', width: '100%', marginBottom: '24px' }}>
      {/* Header */}
      <SectionHeader
        title="Technical Skills & Competencies"
        subtitle="Verified skill badges and proficiency levels"
        icon={<Cpu size={20} />}
        badge={
          <Badge variant="success" size="sm" icon={<ShieldCheck size={12} />}>
            {skills.filter((s) => s.isVerified).length} Verified
          </Badge>
        }
      />

      {/* Skills Grouped by Category or Empty State */}
      {skills.length === 0 ? (
        <EmptyState
          title="No skills added yet"
          description="Add your core engineering skills and take verification tests."
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {categories.map((category) => {
            const categorySkills = skills.filter((s) => (s.category || 'General') === category);
            return (
              <div key={category}>
                <h4
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '10px',
                  }}
                >
                  {category}
                </h4>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    overflowX: 'auto',
                    paddingBottom: '4px',
                  }}
                >
                  {categorySkills.map((skill) => (
                    <div
                      key={skill.id}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '8px 14px',
                        backgroundColor: 'var(--bg-secondary)',
                        borderRadius: '999px',
                        border: `1px solid ${skill.isVerified ? 'var(--primary)' : 'var(--border-color)'}`,
                      }}
                    >
                      <span
                        style={{
                          fontSize: '14px',
                          fontWeight: 600,
                          color: 'var(--text-primary)',
                        }}
                      >
                        {skill.name}
                      </span>

                      <Badge variant={getLevelVariant(skill.level)} size="sm">
                        {skill.level}
                      </Badge>

                      {skill.isVerified && (
                        <span
                          title={skill.verificationSource || 'Verified Skill'}
                          style={{
                            color: 'var(--primary)',
                            display: 'inline-flex',
                            alignItems: 'center',
                          }}
                        >
                          <CheckCircle2 size={14} />
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
};

