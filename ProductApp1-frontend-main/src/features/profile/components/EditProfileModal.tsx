/**
 * ================================================================
 * COMPONENT: `EditProfileModal`
 * ================================================================
 *
 * PURPOSE:
 * Popup modal form for updating candidate personal details and contact info.
 *
 * FEATURES IMPLEMENTED:
 * - Local state synchronization with active candidate profile (`formData`)
 * - Form input fields for `FullName`, `Email`, `Phone`, `DOB`, `Gender`, `District`, `Location`, `Role`, `PreferredRole`, and `Bio`
 * - Form submission handler (`handleSubmit` calling `onSave`)
 *
 * PROPS:
 * - `isOpen`: Boolean modal visibility flag
 * - `onClose`: Modal close handler
 * - `profile`: Candidate `UserProfile` object
 * - `onSave`: Save profile changes callback handler
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { useState, useEffect, type FormEvent } from 'react';
import type { UserProfile } from '@/types/profile';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { TextArea } from '@/components/ui/TextArea';
import { Button } from '@/components/ui/Button';

export interface EditProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  profile: UserProfile;
  onSave: (updatedProfile: UserProfile) => void;
}

export const EditProfileModal = ({
  isOpen,
  onClose,
  profile,
  onSave,
}: EditProfileModalProps) => {
  const [formData, setFormData] = useState<UserProfile>(profile);

  // Synchronize local form state when profile prop changes
  useEffect(() => {
    setFormData(profile);
  }, [profile, isOpen]);

  // Form submit handler
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Edit Job Seeker Profile"
      description="Update your personal details, contact info, and role preferences."
      maxWidth="600px"
      footer={
        <>
          <Button variant="outline" size="md" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" size="md" type="submit" form="edit-profile-form">
            Save Profile Changes
          </Button>
        </>
      }
    >
      <form
        id="edit-profile-form"
        onSubmit={handleSubmit}
        style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
      >
        {/* Full Name Field */}
        <Input
          label="Full Name"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          required
        />

        {/* Email & Phone */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <Input
            label="Phone Number"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />
        </div>

        {/* DOB & Gender */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Input
            label="Date of Birth"
            type="date"
            value={formData.dateOfBirth}
            onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
          />
          <Select
            label="Gender"
            value={formData.gender}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
            options={[
              { label: 'Male', value: 'Male' },
              { label: 'Female', value: 'Female' },
              { label: 'Non-binary / Other', value: 'Other' },
              { label: 'Prefer not to say', value: 'Prefer not to say' },
            ]}
          />
        </div>

        {/* District & Location */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <Input
            label="District / Region"
            value={formData.district}
            onChange={(e) => setFormData({ ...formData, district: e.target.value })}
            required
          />
          <Input
            label="Current Location"
            value={formData.location}
            onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            required
          />
        </div>

        {/* Role & Target Role */}
        <Input
          label="Current Professional Role / Title"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
          required
        />

        <Input
          label="Preferred Target Job Role"
          value={formData.preferredJobRole}
          onChange={(e) => setFormData({ ...formData, preferredJobRole: e.target.value })}
          required
        />

        {/* Bio Summary */}
        <TextArea
          label="Professional Summary / Bio"
          rows={3}
          value={formData.bio || ''}
          onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
          placeholder="Briefly describe your software development experience and career goals..."
        />
      </form>
    </Modal>
  );
};

