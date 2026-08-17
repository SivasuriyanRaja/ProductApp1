/**
 * ================================================================
 * FILE: AssessmentView.tsx
 * ================================================================
 *
 * PURPOSE:
 * Interactive multi-step online skill assessment container view.
 *
 * FEATURES IMPLEMENTED:
 * - 3-step state machine (`pre_test` -> `active_test` -> `results`)
 * - Step 1 (`pre_test`): Overview, instructions, environment check simulation, and test start callout
 * - Step 2 (`active_test`): Active test timer, question card, option selection, bookmarking, and question palette navigator
 * - Step 3 (`results`): Local score evaluation (`calculateResultsLocally`), accuracy scorecard, skill domain breakdown, and regional rankings
 * - Confirmation modal dialog before final submission (`AssessmentSubmitDialog`)
 * - Floating toast notifications (`Toast`)
 *
 * STATE MANAGEMENT:
 * - `flowStep`: Active workflow step (`'pre_test' | 'active_test' | 'results'`)
 * - `userAnswers`: Dictionary mapping question ID -> selected option index
 * - `markedQuestions`: Dictionary tracking bookmarked review flags
 * - `remainingSeconds`: Continuous 1-second ticker countdown state
 *
 * DATA SOURCE:
 * - `mockAssessment`, `mockQuestions`, `mockLeaderboardResults`, `mockDefaultResult` (`src/features/assessment/data/mockAssessmentData.ts`)
 *
 * CONNECTED COMPONENTS:
 * - `AssessmentHeader`, `AssessmentOverview`, `AssessmentInstructions`
 * - `EnvironmentCheck`, `AssessmentStart`
 * - `QuestionCard`, `QuestionNavigator`, `AssessmentTimer`, `AssessmentProgress`, `AssessmentToolbar`
 * - `AssessmentSubmitDialog`, `AssessmentResult`, `SkillPerformance`, `RankingSummary`
 *
 * IMPLEMENTATION STATUS:
 * Complete & Interactive Assessment View.
 * ================================================================
 */

import { useState, useRef } from 'react';
import { useNavigate, Link } from '@tanstack/react-router';
import {
  mockAssessment,
  mockQuestions,
  mockLeaderboardResults,
  mockDefaultResult,
} from '../data/mockAssessmentData';
import { AssessmentHeader } from './AssessmentHeader';
import { AssessmentOverview } from './AssessmentOverview';
import { AssessmentInstructions } from './AssessmentInstructions';
import { EnvironmentCheck } from './EnvironmentCheck';
import { AssessmentStart } from './AssessmentStart';
import { QuestionCard } from './QuestionCard';
import { QuestionNavigator } from './QuestionNavigator';
import { AssessmentTimer } from './AssessmentTimer';
import { AssessmentProgress } from './AssessmentProgress';
import { AssessmentToolbar } from './AssessmentToolbar';
import { AssessmentSubmitDialog } from './AssessmentSubmitDialog';
import { AssessmentResult } from './AssessmentResult';
import { SkillPerformance } from './SkillPerformance';
import { RankingSummary } from './RankingSummary';
import { ThemeToggle } from '@/components/ThemeToggle';
import { Toast } from '@/components/ui/Toast';
import { Button } from '@/components/ui/Button';
import { Trophy, User, FileCheck } from 'lucide-react';
import type {
  EnvironmentCheckStatus,
  AssessmentResult as AssessmentResultType,
  SkillResult,
} from '../types/assessment';

type FlowStep = 'pre_test' | 'active_test' | 'results';

export const AssessmentView = () => {
  const navigate = useNavigate();
  const [flowStep, setFlowStep] = useState<FlowStep>('pre_test');

  // Environment Check state
  const [envStatus, setEnvStatus] = useState<EnvironmentCheckStatus>({
    camera: 'pending',
    microphone: 'pending',
    screenShare: 'pending',
    browser: 'pending',
    network: 'pending',
    overallStatus: 'pending',
  });

  // Active Assessment State
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [markedQuestions, setMarkedQuestions] = useState<Record<string, boolean>>({});
  const [remainingSeconds, setRemainingSeconds] = useState(mockAssessment.durationMinutes * 60);
  const [isSubmitDialogOpen, setIsSubmitDialogOpen] = useState(false);

  // Result State
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResultType | null>(null);

  // Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [toastType, setToastType] = useState<'info' | 'success' | 'warning' | 'error'>('info');

  const performanceRef = useRef<HTMLDivElement>(null);
  const rankingRef = useRef<HTMLDivElement>(null);

  // Floating toast message trigger
  const showToast = (message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    setToastType(type);
    setToastMessage(message);
  };

  // Initiates active test timer and view step
  const handleStartTest = () => {
    setFlowStep('active_test');
    setCurrentQuestionIndex(0);
    setRemainingSeconds(mockAssessment.durationMinutes * 60);
    showToast('Assessment started! Good luck.', 'info');
  };

  // Records selected option index for current active question
  const handleSelectOption = (optionIndex: number) => {
    const qId = mockQuestions[currentQuestionIndex].id;
    setUserAnswers((prev) => ({
      ...prev,
      [qId]: optionIndex,
    }));
  };

  // Clears selected option for current active question
  const handleClearAnswer = () => {
    const qId = mockQuestions[currentQuestionIndex].id;
    setUserAnswers((prev) => {
      const next = { ...prev };
      delete next[qId];
      return next;
    });
    showToast(`Cleared selection for Question ${currentQuestionIndex + 1}`, 'info');
  };

  // Toggles review bookmark for current active question
  const handleToggleMark = () => {
    const qId = mockQuestions[currentQuestionIndex].id;
    setMarkedQuestions((prev) => ({
      ...prev,
      [qId]: !prev[qId],
    }));
    const isNowMarked = !markedQuestions[qId];
    showToast(
      isNowMarked
        ? `Question ${currentQuestionIndex + 1} marked for review.`
        : `Removed review mark from Question ${currentQuestionIndex + 1}.`,
      'info'
    );
  };

  // Evaluates score locally across questions and skill domain categories
  const calculateResultsLocally = (): AssessmentResultType => {
    let correctCount = 0;
    let totalScore = 0;

    const skillStats: Record<string, { total: number; correct: number; totalMarks: number; scored: number }> = {};

    mockQuestions.forEach((q) => {
      if (!skillStats[q.skill]) {
        skillStats[q.skill] = { total: 0, correct: 0, totalMarks: 0, scored: 0 };
      }
      skillStats[q.skill].total += 1;
      skillStats[q.skill].totalMarks += q.marks;

      const selected = userAnswers[q.id];
      if (selected !== undefined && selected === q.correctOption) {
        correctCount += 1;
        totalScore += q.marks;
        skillStats[q.skill].correct += 1;
        skillStats[q.skill].scored += q.marks;
      }
    });

    const answeredCount = Object.keys(userAnswers).length;
    const unansweredCount = mockQuestions.length - answeredCount;
    const incorrectCount = answeredCount - correctCount;

    const skillResults: SkillResult[] = Object.keys(skillStats).map((skill) => {
      const stats = skillStats[skill];
      const pct = Math.round((stats.correct / stats.total) * 100);
      let level: SkillResult['performanceLevel'] = 'Needs Improvement';
      if (pct >= 85) level = 'Excellent';
      else if (pct >= 70) level = 'Strong';
      else if (pct >= 50) level = 'Good';

      return {
        skill,
        totalQuestions: stats.total,
        correctAnswers: stats.correct,
        score: stats.scored,
        percentage: pct,
        performanceLevel: level,
      };
    });

    const percentage = Math.round((totalScore / mockAssessment.totalMarks) * 100);

    return {
      assessmentId: mockAssessment.id,
      score: totalScore,
      totalMarks: mockAssessment.totalMarks,
      percentage,
      passed: percentage >= mockAssessment.passingScore,
      rank: 12,
      totalCandidates: 1450,
      correctCount,
      incorrectCount,
      unansweredCount,
      completedAt: 'Just now',
      skillResults,
    };
  };

  // Confirms submission and moves to results step
  const handleFinalSubmit = () => {
    setIsSubmitDialogOpen(false);
    const calculated = calculateResultsLocally();
    setAssessmentResult(calculated);
    setFlowStep('results');
    showToast('Assessment submitted successfully! Evaluation complete.', 'success');
  };

  // 1-second interval ticker callback
  const handleTimerTick = () => {
    setRemainingSeconds((prev) => Math.max(0, prev - 1));
  };

  // Time expiration auto-submission handler
  const handleTimeUp = () => {
    showToast('Time expired! Auto-submitting your assessment.', 'warning');
    handleFinalSubmit();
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
            <Link to="/dashboard" style={{ textDecoration: 'none' }}>
              <Button variant="outline" size="sm">
                Dashboard
              </Button>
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
                <Trophy size={18} />
              </div>
              <h2 style={{ fontSize: '18px', fontWeight: 800, color: 'var(--text-primary)', margin: 0 }}>
                Skill Assessment
              </h2>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {flowStep === 'active_test' && (
              <AssessmentTimer
                remainingSeconds={remainingSeconds}
                onTick={handleTimerTick}
                onTimeUp={handleTimeUp}
              />
            )}

            <Link to="/resume" style={{ textDecoration: 'none' }}>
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
                <FileCheck size={16} />
                <span className="hidden-xs">Resume & AI</span>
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
        {/* Header */}
        <AssessmentHeader
          assessment={mockAssessment}
          onBackClick={() => navigate({ to: '/dashboard' })}
        />

        {/* STEP 1: Pre-Test Setup & Instructions */}
        {flowStep === 'pre_test' && (
          <>
            <AssessmentOverview assessment={mockAssessment} />
            <AssessmentInstructions />
            <EnvironmentCheck status={envStatus} onStatusChange={setEnvStatus} />
            <AssessmentStart
              assessment={mockAssessment}
              environmentStatus={envStatus}
              onStartClick={handleStartTest}
            />
          </>
        )}

        {/* STEP 2: Active Test Interface */}
        {flowStep === 'active_test' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <AssessmentProgress
              answeredCount={Object.keys(userAnswers).length}
              totalQuestions={mockQuestions.length}
            />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr) 280px',
                gap: '20px',
                alignItems: 'start',
              }}
              className="assessment-responsive-grid"
            >
              {/* Left Column: Active Question & Toolbar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', minWidth: 0 }}>
                <QuestionCard
                  question={mockQuestions[currentQuestionIndex]}
                  totalQuestions={mockQuestions.length}
                  selectedOption={userAnswers[mockQuestions[currentQuestionIndex].id] ?? null}
                  onSelectOption={handleSelectOption}
                />

                <AssessmentToolbar
                  currentIndex={currentQuestionIndex}
                  totalQuestions={mockQuestions.length}
                  hasAnswer={userAnswers[mockQuestions[currentQuestionIndex].id] !== undefined}
                  isMarked={Boolean(markedQuestions[mockQuestions[currentQuestionIndex].id])}
                  onPrevious={() => setCurrentQuestionIndex((prev) => Math.max(0, prev - 1))}
                  onNext={() => setCurrentQuestionIndex((prev) => Math.min(mockQuestions.length - 1, prev + 1))}
                  onToggleMark={handleToggleMark}
                  onClearAnswer={handleClearAnswer}
                  onSubmitClick={() => setIsSubmitDialogOpen(true)}
                />
              </div>

              {/* Right Column: Question Navigator */}
              <div>
                <QuestionNavigator
                  totalQuestions={mockQuestions.length}
                  currentIndex={currentQuestionIndex}
                  answers={userAnswers}
                  markedQuestions={markedQuestions}
                  questionIds={mockQuestions.map((q) => q.id)}
                  onSelectQuestion={(idx) => setCurrentQuestionIndex(idx)}
                />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: Results & Skill Breakdown */}
        {flowStep === 'results' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <AssessmentResult
              result={assessmentResult || mockDefaultResult}
              onViewPerformanceClick={() => performanceRef.current?.scrollIntoView({ behavior: 'smooth' })}
              onViewRankingClick={() => rankingRef.current?.scrollIntoView({ behavior: 'smooth' })}
              onBackToDashboardClick={() => navigate({ to: '/dashboard' })}
            />

            <div ref={performanceRef}>
              <SkillPerformance
                skillResults={assessmentResult?.skillResults || mockDefaultResult.skillResults}
              />
            </div>

            <div ref={rankingRef}>
              <RankingSummary rankings={mockLeaderboardResults} />
            </div>
          </div>
        )}
      </main>

      {/* Confirmation Dialog Modal */}
      <AssessmentSubmitDialog
        isOpen={isSubmitDialogOpen}
        answeredCount={Object.keys(userAnswers).length}
        unansweredCount={mockQuestions.length - Object.keys(userAnswers).length}
        totalQuestions={mockQuestions.length}
        onCancel={() => setIsSubmitDialogOpen(false)}
        onConfirmSubmit={handleFinalSubmit}
      />

      {/* Toast Notification */}
      <Toast
        isVisible={Boolean(toastMessage)}
        message={toastMessage || ''}
        type={toastType}
        onClose={() => setToastMessage(null)}
      />
    </div>
  );
};

