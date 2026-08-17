/**
 * ================================================================
 * COMPONENT: `AISuggestionsSection`
 * ================================================================
 *
 * PURPOSE:
 * 4-category AI career recommendation card grid (`Resume`, `Skill`, `Profile`, `Assessment Prep`).
 *
 * FEATURES IMPLEMENTED:
 * - 4-item suggestion category cards
 * - Color-coded icon badges (`FileText`, `Cpu`, `UserCheck`, `Flame`)
 * - Actionable bullet points in each category
 *
 * PROPS:
 * - `suggestions`: `AISuggestions` object
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Sparkles, FileText, Cpu, UserCheck, Flame } from 'lucide-react';
import type { AISuggestions } from '../types/resume';

interface AISuggestionsSectionProps {
  suggestions: AISuggestions;
}

export const AISuggestionsSection = ({ suggestions }: AISuggestionsSectionProps) => {
  // Suggestion category configuration array
  const categories = [
    {
      title: 'Resume Improvements',
      icon: FileText,
      color: 'var(--primary)',
      bg: 'var(--primary-subtle)',
      items: suggestions.resumeImprovements,
    },
    {
      title: 'Skill Improvements',
      icon: Cpu,
      color: 'var(--accent)',
      bg: 'rgba(139, 92, 246, 0.12)',
      items: suggestions.skillImprovements,
    },
    {
      title: 'Profile Improvements',
      icon: UserCheck,
      color: 'var(--success)',
      bg: 'rgba(16, 185, 129, 0.12)',
      items: suggestions.profileImprovements,
    },
    {
      title: 'Assessment Preparation',
      icon: Flame,
      color: 'var(--warning)',
      bg: 'rgba(245, 158, 11, 0.12)',
      items: suggestions.assessmentPrep,
    },
  ];

  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <SectionHeader
        title="AI Recommendations & Guidance"
        subtitle="Actionable suggestions to improve your resume quality, skill coverage, and assessment readiness"
        icon={<Sparkles size={20} />}
      />

      {/* 4 Category Recommendation Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '16px',
        }}
      >
        {categories.map((cat) => {
          const IconComp = cat.icon;
          return (
            <div
              key={cat.title}
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '12px',
                padding: '16px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div
                  style={{
                    padding: '8px',
                    borderRadius: '8px',
                    backgroundColor: cat.bg,
                    color: cat.color,
                    display: 'flex',
                  }}
                >
                  <IconComp size={18} />
                </div>
                <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                  {cat.title}
                </h4>
              </div>

              <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {cat.items.map((item, idx) => (
                  <li key={idx} style={{ fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

