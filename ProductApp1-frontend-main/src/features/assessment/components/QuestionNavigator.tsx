/**
 * ================================================================
 * COMPONENT: `QuestionNavigator`
 * ================================================================
 *
 * PURPOSE:
 * Grid navigation palette displaying question numbers with visual status color coding during active test.
 *
 * FEATURES IMPLEMENTED:
 * - 5-column grid palette of numbered question buttons
 * - Color-coded status states:
 *   - Current question (`var(--primary)`)
 *   - Answered question (`var(--success)`)
 *   - Marked for review (`var(--warning)` + bookmark icon)
 *   - Unanswered question (`var(--bg-secondary)`)
 * - Answered counter badge (`Answered 8 / 10`)
 * - Color-coded status legend guide
 *
 * PROPS:
 * - `totalQuestions`: Total questions count
 * - `currentIndex`: Active question index (0-based)
 * - `answers`: Record mapping question IDs to selected option indices
 * - `markedQuestions`: Record mapping question IDs to bookmark boolean flags
 * - `questionIds`: List of question ID strings
 * - `onSelectQuestion`: Question click handler callback
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Bookmark } from 'lucide-react';

interface QuestionNavigatorProps {
  totalQuestions: number;
  currentIndex: number;
  answers: Record<string, number>;
  markedQuestions: Record<string, boolean>;
  questionIds: string[];
  onSelectQuestion: (index: number) => void;
}

export const QuestionNavigator = ({
  totalQuestions,
  currentIndex,
  answers,
  markedQuestions,
  questionIds,
  onSelectQuestion,
}: QuestionNavigatorProps) => {
  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {/* Header & Answered Counter */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <h4 style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text-primary)', margin: 0 }}>
          Question Navigator
        </h4>
        <Badge variant="secondary" size="sm">
          {Object.keys(answers).length} / {totalQuestions} Answered
        </Badge>
      </div>

      {/* Grid of Numbered Question Buttons */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '10px',
        }}
      >
        {Array.from({ length: totalQuestions }).map((_, index) => {
          const qId = questionIds[index];
          const isCurrent = currentIndex === index;
          const isAnswered = answers[qId] !== undefined;
          const isMarked = Boolean(markedQuestions[qId]);

          // Color palette logic
          let bgColor = 'var(--bg-secondary)';
          let borderColor = 'var(--border-color)';
          let textColor = 'var(--text-secondary)';

          if (isCurrent) {
            bgColor = 'var(--primary)';
            borderColor = 'var(--primary)';
            textColor = '#ffffff';
          } else if (isMarked) {
            bgColor = 'rgba(245, 158, 11, 0.2)';
            borderColor = 'var(--warning)';
            textColor = 'var(--warning)';
          } else if (isAnswered) {
            bgColor = 'rgba(16, 185, 129, 0.15)';
            borderColor = 'var(--success)';
            textColor = 'var(--success)';
          }

          return (
            <button
              key={index}
              type="button"
              onClick={() => onSelectQuestion(index)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                height: '42px',
                borderRadius: '8px',
                backgroundColor: bgColor,
                border: `2px solid ${borderColor}`,
                color: textColor,
                fontSize: '14px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
              title={`Question ${index + 1}${isAnswered ? ' (Answered)' : ''}${isMarked ? ' (Marked for Review)' : ''}`}
            >
              {index + 1}
              {isMarked && (
                <Bookmark
                  size={10}
                  style={{
                    position: 'absolute',
                    top: '3px',
                    right: '3px',
                    fill: 'currentColor',
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Color Status Legend */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '8px',
          paddingTop: '8px',
          borderTop: '1px solid var(--border-color)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-secondary)' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: 'var(--primary)' }} />
          <span>Current Question</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-secondary)' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: 'rgba(16, 185, 129, 0.15)', border: '1px solid var(--success)' }} />
          <span>Answered</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-secondary)' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: 'rgba(245, 158, 11, 0.2)', border: '1px solid var(--warning)' }} />
          <span>Marked for Review</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', color: 'var(--text-secondary)' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }} />
          <span>Unanswered</span>
        </div>
      </div>
    </Card>
  );
};

