/**
 * ================================================================
 * COMPONENT: `ResumeUpload`
 * ================================================================
 *
 * PURPOSE:
 * Drag-and-drop resume file uploader component with client-side format and size validation.
 *
 * FEATURES IMPLEMENTED:
 * - HTML5 drag and drop zone (`onDragOver`, `onDragLeave`, `onDrop`)
 * - Format validation (`.pdf` and `.docx` document types only)
 * - Size validation (`MAX_FILE_SIZE_BYTES = 5 MB`)
 * - Simulated upload & AI parsing progress bar (`setUploadProgress` ticker)
 * - Error alert banner rendering (`errorState`)
 * - Uploaded file metadata card with "Replace" and "Remove" action buttons
 *
 * PROPS:
 * - `currentFile`: Active `ResumeFile` object
 * - `onFileUpload`: Upload success callback handler
 * - `onFileRemove`: File removal callback handler
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active (Frontend File Validation + Simulated Upload).
 * ================================================================
 */

import { useState, useRef, type ChangeEvent, type DragEvent } from 'react';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { UploadCloud, FileText, AlertTriangle, CheckCircle, RefreshCw, Trash2 } from 'lucide-react';
import type { ResumeFile } from '../types/resume';

interface ResumeUploadProps {
  currentFile: ResumeFile;
  onFileUpload: (file: ResumeFile) => void;
  onFileRemove: () => void;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB validation limit

export const ResumeUpload = ({
  currentFile,
  onFileUpload,
  onFileRemove,
}: ResumeUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [errorState, setErrorState] = useState<string | null>(null);

  // Formats bytes into human readable KB / MB string
  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  // Validates file format and size before triggering upload simulation
  const processSelectedFile = (rawFile: File) => {
    setErrorState(null);

    const filename = rawFile.name;
    const fileExtension = filename.split('.').pop()?.toLowerCase();

    // 1. Format validation (.pdf and .docx only)
    if (fileExtension !== 'pdf' && fileExtension !== 'docx') {
      setErrorState(
        `Unsupported file format ".${fileExtension || 'unknown'}". Please select a PDF (.pdf) or DOCX (.docx) document.`
      );
      return;
    }

    // 2. Size validation (max 5MB)
    if (rawFile.size > MAX_FILE_SIZE_BYTES) {
      setErrorState(
        `File size (${formatBytes(rawFile.size)}) exceeds the maximum allowed limit of 5 MB.`
      );
      return;
    }

    // 3. Simulate frontend upload progress
    setUploadProgress(10);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev === null) return 100;
        if (prev >= 90) {
          clearInterval(interval);
          setTimeout(() => {
            setUploadProgress(null);
            const newResumeFile: ResumeFile = {
              name: filename,
              size: rawFile.size,
              formattedSize: formatBytes(rawFile.size),
              type: fileExtension as 'pdf' | 'docx',
              uploadDate: 'Just now',
              status: 'success',
            };
            onFileUpload(newResumeFile);
          }, 300);
          return 100;
        }
        return prev + 25;
      });
    }, 150);
  };

  // File input change handler
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  // Drag over handler
  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  // Drag leave handler
  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  // Drop handler
  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processSelectedFile(file);
    }
  };

  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Header */}
      <SectionHeader
        title="Resume Upload & Parsing"
        subtitle="Upload your document in PDF or DOCX format (Max 5 MB validation limit)"
        icon={<UploadCloud size={20} />}
      />

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        onChange={handleFileChange}
        style={{ display: 'none' }}
        id="resume-file-input"
        aria-label="Upload resume file (PDF or DOCX)"
      />

      {/* Dropzone Area */}
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          padding: '32px 20px',
          backgroundColor: isDragging ? 'var(--primary-subtle)' : 'var(--bg-secondary)',
          borderRadius: '12px',
          border: `2px dashed ${isDragging ? 'var(--primary)' : 'var(--border-color)'}`,
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            padding: '14px',
            borderRadius: '50%',
            backgroundColor: 'var(--primary-subtle)',
            color: 'var(--primary)',
            display: 'flex',
          }}
        >
          <UploadCloud size={28} />
        </div>

        <div>
          <h3 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 4px 0' }}>
            Click to upload or drag & drop resume file
          </h3>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>
            Supports PDF (.pdf) and Word (.docx) documents up to 5 MB
          </p>
        </div>

        <Button variant="outline" size="sm" type="button" onClick={(e) => {
          e.stopPropagation();
          fileInputRef.current?.click();
        }}>
          Browse Files
        </Button>
      </div>

      {/* Upload Progress Bar */}
      {uploadProgress !== null && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-secondary)' }}>
            <span>Simulating resume upload & AI parsing...</span>
            <span>{uploadProgress}%</span>
          </div>
          <ProgressBar value={uploadProgress} max={100} animated color="var(--primary)" />
        </div>
      )}

      {/* Validation Error Alert */}
      {errorState && (
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: '10px',
            padding: '12px 16px',
            backgroundColor: 'rgba(239, 68, 68, 0.12)',
            borderRadius: '10px',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            color: 'var(--danger)',
            fontSize: '13px',
          }}
          role="alert"
        >
          <AlertTriangle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div style={{ flex: 1 }}>
            <strong>Upload Error:</strong> {errorState}
          </div>
        </div>
      )}

      {/* Active Uploaded File Card */}
      {currentFile && currentFile.status === 'success' && uploadProgress === null && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            padding: '14px 16px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '10px',
            border: '1px solid var(--border-color)',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                padding: '8px',
                borderRadius: '8px',
                backgroundColor: 'rgba(16, 185, 129, 0.15)',
                color: 'var(--success)',
                display: 'flex',
              }}
            >
              <FileText size={20} />
            </div>

            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
                  {currentFile.name}
                </h4>
                <CheckCircle size={14} style={{ color: 'var(--success)' }} />
              </div>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                {currentFile.formattedSize} • {currentFile.type.toUpperCase()} • Uploaded {currentFile.uploadDate}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Button
              variant="outline"
              size="sm"
              leftIcon={<RefreshCw size={14} />}
              onClick={() => fileInputRef.current?.click()}
            >
              Replace
            </Button>
            <Button
              variant="danger"
              size="sm"
              leftIcon={<Trash2 size={14} />}
              onClick={onFileRemove}
            >
              Remove
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
};

