/**
 * ================================================================
 * FILE: ResumeView.tsx
 * ================================================================
 *
 * PURPOSE:
 * Master aggregate container view for the Resume & AI Intelligence Hub page.
 *
 * FEATURES IMPLEMENTED:
 * - Resume header banner (`ResumeHeader`) with replace/upload scroll trigger
 * - Drag and drop uploader (`ResumeUpload`) handling file upload and deletion
 * - Document metadata preview card (`ResumePreview`)
 * - 2-column grid row featuring ATS Scorecard (`ATSResumeScoreCard`) and AI Extracted Sections (`AIResumeAnalysis`)
 * - Target role skill gap comparison card (`SkillGapAnalysis`)
 * - 4-category AI career recommendation grid (`AISuggestionsSection`)
 * - Auto-profile sync preview card (`AutoProfileGenerationPreview`)
 * - Floating toast notifications (`Toast`)
 *
 * STATE MANAGEMENT:
 * - `resumeData`: Master state initialized from `mockResumeData` (`currentFile`, `atsScore`, `extractedData`, `skillGap`, `suggestions`)
 * - `toastMessage` & `toastType`: Notification toast state
 *
 * DATA SOURCE:
 * - `mockResumeData` (`src/features/resume/data/mockResumeData.ts`)
 *
 * IMPLEMENTATION STATUS:
 * Complete & Interactive Container View.
 * ================================================================
 */

import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { mockResumeData } from '../data/mockResumeData';
import { ResumeHeader } from './ResumeHeader';
import { ResumeUpload } from './ResumeUpload';
import { ResumePreview } from './ResumePreview';
import { AIResumeAnalysis } from './AIResumeAnalysis';
import { ATSResumeScoreCard } from './ATSResumeScoreCard';
import { SkillGapAnalysis } from './SkillGapAnalysis';
import { AISuggestionsSection } from './AISuggestionsSection';
import { AutoProfileGenerationPreview } from './AutoProfileGenerationPreview';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toast } from '@/components/ui/Toast';
import { FileCheck, LayoutDashboard, User, ArrowLeft } from 'lucide-react';
import type { ResumeFile, ResumeExtractedData } from '../types/resume';

export const ResumeView = () => {
  const [resumeData, setResumeData] = useState(mockResumeData);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'info' | 'success' | 'warning' | 'error'>('info');

  // Triggers floating toast notification
  const showToast = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    setToastType(type);
    setToastMessage(message);
  };

  // Handles new file upload and updates resume data state
  const handleFileUpload = (newFile: ResumeFile) => {
    setResumeData((prev) => ({
      ...prev,
      currentFile: newFile,
    }));
    showToast(`Resume "${newFile.name}" uploaded successfully! AI parsing complete.`, 'success');
  };

  // Clears uploaded resume file state
  const handleFileRemove = () => {
    setResumeData((prev) => ({
      ...prev,
      currentFile: {
        name: '',
        size: 0,
        formattedSize: '',
        type: 'pdf',
        uploadDate: '',
        status: 'idle',
      },
    }));
    showToast('Resume removed.', 'warning');
  };

  // Confirms extracted profile data sync with local candidate state
  const handleConfirmProfileUpdate = (updatedData: ResumeExtractedData) => {
    setResumeData((prev) => ({
      ...prev,
      extractedData: updatedData,
    }));
    showToast('Profile information ready to be updated! (Local state updated)', 'success');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--bg-primary)',
        color: 'var(--text-primary)',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Mobile & Desktop Navigation Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 100,
          backgroundColor: 'var(--glass-bg)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: '1px solid var(--border-color)',
          padding: '12px 16px',
        }}
      >
        <div
          style={{
            maxWidth: '1200px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link
              to="/dashboard"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '8px 12px',
                borderRadius: '8px',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-primary)',
                fontSize: '13px',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <ArrowLeft size={16} />
              <span className="hidden-xs">Dashboard</span>
            </Link>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div
                style={{
                  padding: '6px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--primary-subtle)',
                  color: 'var(--primary)',
                  display: 'flex',
                }}
              >
                <FileCheck size={18} />
              </div>
              <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                Resume & AI Module
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Link to="/dashboard" style={{ textDecoration: 'none' }}>
              <button
                type="button"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <LayoutDashboard size={16} />
                <span className="hidden-xs">Dashboard</span>
              </button>
            </Link>

            <Link to="/profile" style={{ textDecoration: 'none' }}>
              <button
                type="button"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 14px',
                  borderRadius: '8px',
                  backgroundColor: 'var(--primary-subtle)',
                  color: 'var(--primary)',
                  border: '1px solid transparent',
                  fontSize: '13px',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <User size={16} />
                <span className="hidden-xs">My Profile</span>
              </button>
            </Link>

            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <main
        style={{
          flex: 1,
          maxWidth: '1200px',
          width: '100%',
          margin: '0 auto',
          padding: '24px 16px 48px 16px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
      >
        {/* 1. Resume Header */}
        <ResumeHeader
          currentFile={resumeData.currentFile}
          onUploadClick={() => {
            const uploadEl = document.getElementById('resume-upload-section');
            uploadEl?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 2. Resume Upload Component */}
        <div id="resume-upload-section">
          <ResumeUpload
            currentFile={resumeData.currentFile}
            onFileUpload={handleFileUpload}
            onFileRemove={handleFileRemove}
          />
        </div>

        {/* 3. Resume Document Preview Card (if file uploaded) */}
        {resumeData.currentFile && resumeData.currentFile.status === 'success' && (
          <ResumePreview
            file={resumeData.currentFile}
            onReplaceClick={() => {
              const uploadEl = document.getElementById('resume-upload-section');
              uploadEl?.scrollIntoView({ behavior: 'smooth' });
            }}
            onRemoveClick={handleFileRemove}
          />
        )}

        {/* 4 & 5. AI Resume Analysis & ATS Score Preview Row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '20px',
          }}
        >
          <ATSResumeScoreCard data={resumeData.atsScore} />
          <AIResumeAnalysis data={resumeData.extractedData} />
        </div>

        {/* 6. Skill Gap Analysis vs Target Role (Frontend Developer) */}
        <SkillGapAnalysis skillGap={resumeData.skillGap} />

        {/* 7. Categorized AI Suggestions */}
        <AISuggestionsSection suggestions={resumeData.suggestions} />

        {/* 8. Auto Profile Generation Preview */}
        <AutoProfileGenerationPreview
          extractedData={resumeData.extractedData}
          onConfirmProfileUpdate={handleConfirmProfileUpdate}
        />
      </main>

      <Toast
        isVisible={Boolean(toastMessage)}
        message={toastMessage || ''}
        type={toastType}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
};

