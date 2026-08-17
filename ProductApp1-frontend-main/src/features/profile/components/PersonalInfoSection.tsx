/**
 * ================================================================
 * COMPONENT: `PersonalInfoSection`
 * ================================================================
 *
 * PURPOSE:
 * Section card displaying candidate bio summary and personal contact/demographic details.
 *
 * FEATURES IMPLEMENTED:
 * - Professional summary / bio narrative block
 * - Grid of contact fields (`Full Name`, `Email`, `Phone`, `DOB`, `Gender`, `District`, `Preferred Role`)
 * - Icon-decorated detail cards (`User`, `Mail`, `Phone`, `MapPin`, etc.)
 *
 * PROPS:
 * - `profile`: Candidate `UserProfile` object
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import type { UserProfile } from '@/types/profile';
import { Card } from '@/components/ui/Card';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { User, Mail, Phone, Calendar, UserCheck, MapPin, Target, FileText } from 'lucide-react';

export interface PersonalInfoSectionProps {
  profile: UserProfile;
}

export const PersonalInfoSection = ({ profile }: PersonalInfoSectionProps) => {
  // Demographic fields configuration array
  const fields = [
    { label: 'Full Name', value: profile.fullName, icon: User },
    { label: 'Email Address', value: profile.email, icon: Mail },
    { label: 'Phone Number', value: profile.phone, icon: Phone },
    { label: 'Date of Birth', value: profile.dateOfBirth, icon: Calendar },
    { label: 'Gender', value: profile.gender, icon: UserCheck },
    { label: 'District / Region', value: profile.district, icon: MapPin },
    { label: 'Preferred Job Role', value: profile.preferredJobRole, icon: Target },
  ];

  return (
    <Card style={{ padding: '24px', width: '100%', marginBottom: '24px' }}>
      {/* Header */}
      <SectionHeader
        title="Personal Information"
        subtitle="Contact and demographic details for employers"
        icon={<User size={20} />}
      />

      {/* Candidate Bio Callout Box */}
      {profile.bio && (
        <div
          style={{
            padding: '14px 16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '10px',
            borderLeft: '4px solid var(--primary)',
            marginBottom: '20px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--text-muted)',
              marginBottom: '4px',
            }}
          >
            <FileText size={14} /> Professional Summary / Bio
          </div>
          <p style={{ fontSize: '14px', lineHeight: 1.6, color: 'var(--text-primary)' }}>
            {profile.bio}
          </p>
        </div>
      )}

      {/* Contact Fields Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '16px',
        }}
      >
        {fields.map((field) => {
          const IconComp = field.icon;
          return (
            <div
              key={field.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 14px',
                backgroundColor: 'var(--bg-secondary)',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
              }}
            >
              <div
                style={{
                  padding: '8px',
                  borderRadius: '6px',
                  backgroundColor: 'var(--primary-subtle)',
                  color: 'var(--primary)',
                  display: 'flex',
                }}
              >
                <IconComp size={16} />
              </div>
              <div style={{ minWidth: 0, flex: 1 }}>
                <span
                  style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: 500,
                    color: 'var(--text-muted)',
                  }}
                >
                  {field.label}
                </span>
                <span
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    wordBreak: 'break-word',
                  }}
                >
                  {field.value || 'Not specified'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};

