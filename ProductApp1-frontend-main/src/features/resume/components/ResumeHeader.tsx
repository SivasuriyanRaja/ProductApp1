/**
 * ================================================================
 * COMPONENT: `ResumeHeader`
 * ================================================================
 *
 * PURPOSE:
 * Top banner header card for the Resume & AI Intelligence Hub page.
 *
 * FEATURES IMPLEMENTED:
 * - Headline title with AI Analysis badge (`Sparkles` icon)
 * - Current active resume filename and formatted size readout (`Arjun_V_Nair_Resume_2025.pdf`)
 * - "Upload Resume" / "Replace Resume" button trigger (`onUploadClick`)
 *
 * PROPS:
 * - `currentFile`: `ResumeFile` object
 * - `onUploadClick`: Upload trigger handler
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { FileText, Sparkles, Upload } from 'lucide-react';
import type { ResumeFile } from '../types/resume';

interface ResumeHeaderProps {
  currentFile?: ResumeFile;
  onUploadClick?: () => void;
}

export const ResumeHeader = ({ currentFile, onUploadClick }: ResumeHeaderProps) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        padding: '20px 24px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '16px',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-md)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        flexWrap: 'wrap',
      }}
    >
      {/* Title & Active Resume File Metadata */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1, minWidth: '240px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <h1
            style={{
              fontSize: '22px',
              fontWeight: 800,
              color: 'var(--text-primary)',
              letterSpacing: '-0.02em',
              margin: 0,
            }}
          >
            Resume & AI Hub
          </h1>
          <Badge variant="primary" size="md" icon={<Sparkles size={12} />}>
            AI Analysis Preview
          </Badge>
        </div>

        <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0, lineHeight: 1.5 }}>
          Upload your latest resume to inspect your sample ATS compatibility score, identify skill gaps against target roles, and auto-generate profile previews.
        </p>

        {/* Active File Readout */}
        {currentFile && currentFile.status === 'success' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
            <FileText size={14} style={{ color: 'var(--primary)' }} />
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-primary)' }}>
              Active Resume: {currentFile.name}
            </span>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
              ({currentFile.formattedSize})
            </span>
          </div>
        )}
      </div>

      {/* Upload Action Button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <Button
          variant="primary"
          leftIcon={<Upload size={16} />}
          onClick={onUploadClick}
        >
          {currentFile && currentFile.status === 'success' ? 'Replace Resume' : 'Upload Resume'}
        </Button>
      </div>
    </div>
  );
};

