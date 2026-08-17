/**
 * ================================================================
 * COMPONENT: `AutoProfileGenerationPreview`
 * ================================================================
 *
 * PURPOSE:
 * Selective sync preview card allowing candidates to review and edit extracted resume data before updating candidate profile.
 *
 * FEATURES IMPLEMENTED:
 * - Toggleable inline editing mode (`isEditing` state with `Input` controls)
 * - Extracted Personal Details, Education, and Skills summary blocks
 * - "Confirm & Update Profile" action button (`onConfirmProfileUpdate`)
 *
 * PROPS:
 * - `extractedData`: `ResumeExtractedData` object
 * - `onConfirmProfileUpdate`: Sync confirmation handler
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useState } from 'react';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { UserCheck, Sparkles, Edit3, CheckCircle2, User, GraduationCap, Cpu } from 'lucide-react';
import type { ResumeExtractedData } from '../types/resume';

interface AutoProfileGenerationPreviewProps {
  extractedData: ResumeExtractedData;
  onConfirmProfileUpdate: (updatedData: ResumeExtractedData) => void;
}

export const AutoProfileGenerationPreview = ({
  extractedData,
  onConfirmProfileUpdate,
}: AutoProfileGenerationPreviewProps) => {
  const [formData, setFormData] = useState<ResumeExtractedData>({ ...extractedData });
  const [isEditing, setIsEditing] = useState(false);

  // Updates candidate personal details field
  const handlePersonalInfoChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value,
      },
    }));
  };

  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Header */}
      <SectionHeader
        title="Auto Profile Generation Preview"
        subtitle="Review and refine structural data extracted from your resume before syncing with your candidate profile"
        icon={<UserCheck size={20} />}
        badge={
          <Badge variant="primary" size="md" icon={<Sparkles size={12} />}>
            Preview Mode
          </Badge>
        }
        action={
          <Button
            variant="outline"
            size="sm"
            leftIcon={<Edit3 size={14} />}
            onClick={() => setIsEditing(!isEditing)}
          >
            {isEditing ? 'Done Editing' : 'Edit Extracted Fields'}
          </Button>
        }
      />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Personal Information Review/Edit Card */}
        <div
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <User size={16} style={{ color: 'var(--primary)' }} />
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
              Personal Details & Target Role
            </h4>
          </div>

          {isEditing ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
              <Input
                label="Full Name"
                value={formData.personalInfo.fullName}
                onChange={(e) => handlePersonalInfoChange('fullName', e.target.value)}
              />
              <Input
                label="Headline Role"
                value={formData.personalInfo.role}
                onChange={(e) => handlePersonalInfoChange('role', e.target.value)}
              />
              <Input
                label="District / Location"
                value={formData.personalInfo.district}
                onChange={(e) => handlePersonalInfoChange('district', e.target.value)}
              />
              <Input
                label="Email"
                value={formData.personalInfo.email}
                onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
              />
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Name</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {formData.personalInfo.fullName}
                </span>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Current Role</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {formData.personalInfo.role}
                </span>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>District</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {formData.personalInfo.district} ({formData.personalInfo.location})
                </span>
              </div>
              <div>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Email</span>
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)' }}>
                  {formData.personalInfo.email}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Education & Skills Summary Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '16px',
          }}
        >
          <div
            style={{
              padding: '16px',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <GraduationCap size={16} style={{ color: 'var(--primary)' }} />
              <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                Education ({formData.education.length} Found)
              </h4>
            </div>
            {formData.education.map((edu) => (
              <div key={edu.id} style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                • {edu.degree} - {edu.institution} ({edu.graduationYear})
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '16px',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '12px',
              border: '1px solid var(--border-color)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <Cpu size={16} style={{ color: 'var(--primary)' }} />
              <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                Skills ({formData.skills.length} Detected)
              </h4>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {formData.skills.map((skl) => (
                <Badge key={skl.id} variant="secondary" size="sm">
                  {skl.name}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Sync Action Button */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '8px' }}>
          <Button
            variant="primary"
            size="md"
            rightIcon={<CheckCircle2 size={16} />}
            onClick={() => onConfirmProfileUpdate(formData)}
          >
            Confirm & Update Profile
          </Button>
        </div>
      </div>
    </Card>
  );
};

