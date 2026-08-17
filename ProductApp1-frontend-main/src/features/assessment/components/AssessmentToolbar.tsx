/**
 * ================================================================
 * COMPONENT: `AssessmentToolbar`
 * ================================================================
 *
 * PURPOSE:
 * Action toolbar component at the bottom of the test question card.
 *
 * FEATURES IMPLEMENTED:
 * - `Previous` & `Next` question pagination navigation buttons
 * - `Mark for Review` / `Unmark Review` toggle button (`Bookmark`)
 * - `Clear Answer` reset button (enabled when question is answered)
 * - `Submit Assessment` trigger button (`onSubmitClick`)
 *
 * PROPS:
 * - `currentIndex`: Active question index (0-based)
 * - `totalQuestions`: Total questions count
 * - `hasAnswer`: Boolean flag indicating if current question has a selected answer
 * - `isMarked`: Boolean flag indicating if current question is bookmarked for review
 * - Navigation and action callback functions
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Button } from '@/components/ui/Button';
import { ArrowLeft, ArrowRight, Bookmark, RotateCcw, Send } from 'lucide-react';

interface AssessmentToolbarProps {
  currentIndex: number;
  totalQuestions: number;
  hasAnswer: boolean;
  isMarked: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onToggleMark: () => void;
  onClearAnswer: () => void;
  onSubmitClick: () => void;
}

export const AssessmentToolbar = ({
  currentIndex,
  totalQuestions,
  hasAnswer,
  isMarked,
  onPrevious,
  onNext,
  onToggleMark,
  onClearAnswer,
  onSubmitClick,
}: AssessmentToolbarProps) => {
  const isFirst = currentIndex === 0;
  const isLast = currentIndex === totalQuestions - 1;

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '12px',
        flexWrap: 'wrap',
        padding: '16px 20px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '14px',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {/* Pagination Navigation Buttons */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Button
          variant="outline"
          size="sm"
          leftIcon={<ArrowLeft size={16} />}
          disabled={isFirst}
          onClick={onPrevious}
        >
          Previous
        </Button>

        {!isLast && (
          <Button
            variant="secondary"
            size="sm"
            rightIcon={<ArrowRight size={16} />}
            onClick={onNext}
          >
            Next
          </Button>
        )}
      </div>

      {/* Action Controls (Mark for Review, Clear Answer, Submit) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Button
          variant={isMarked ? 'secondary' : 'outline'}
          size="sm"
          leftIcon={<Bookmark size={15} style={{ fill: isMarked ? 'currentColor' : 'none' }} />}
          onClick={onToggleMark}
        >
          {isMarked ? 'Unmark Review' : 'Mark for Review'}
        </Button>

        {hasAnswer && (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<RotateCcw size={14} />}
            onClick={onClearAnswer}
          >
            Clear Answer
          </Button>
        )}

        <Button
          variant="primary"
          size="sm"
          rightIcon={<Send size={15} />}
          onClick={onSubmitClick}
        >
          Submit Assessment
        </Button>
      </div>
    </div>
  );
};

