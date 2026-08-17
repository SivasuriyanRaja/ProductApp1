/**
 * ================================================================
 * COMPONENT: `QuestionCard`
 * ================================================================
 *
 * PURPOSE:
 * Individual multiple-choice question view component during active assessment.
 *
 * FEATURES IMPLEMENTED:
 * - Question index badge (`Question 1 of 10`)
 * - Difficulty rating (`EASY` / `MEDIUM` / `HARD`) and skill category badges
 * - Accessible radio selection options (A, B, C, D)
 * - Selection change callback trigger (`onSelectOption`)
 *
 * PROPS:
 * - `question`: `AssessmentQuestion` object
 * - `totalQuestions`: Total questions in test session
 * - `selectedOption`: Index of currently selected option or null
 * - `onSelectOption`: Option click handler callback
 *
 * IMPLEMENTATION STATUS:
 * Complete & Active.
 * ================================================================
 */

import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { HelpCircle } from 'lucide-react';
import type { AssessmentQuestion } from '../types/assessment';

interface QuestionCardProps {
  question: AssessmentQuestion;
  totalQuestions: number;
  selectedOption: number | null;
  onSelectOption: (optionIndex: number) => void;
}

export const QuestionCard = ({
  question,
  totalQuestions,
  selectedOption,
  onSelectOption,
}: QuestionCardProps) => {
  // Select difficulty badge color variant
  const getDifficultyVariant = (difficulty: AssessmentQuestion['difficulty']) => {
    switch (difficulty) {
      case 'easy':
        return 'success';
      case 'medium':
        return 'warning';
      case 'hard':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  return (
    <Card glass style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Top Question Header & Badges */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              padding: '6px 12px',
              borderRadius: '8px',
              backgroundColor: 'var(--primary-subtle)',
              color: 'var(--primary)',
              fontSize: '13px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <HelpCircle size={16} />
            <span>Question {question.questionNumber} of {totalQuestions}</span>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Badge variant="secondary" size="sm">
            {question.skill}
          </Badge>
          <Badge variant={getDifficultyVariant(question.difficulty)} size="sm">
            {question.difficulty.toUpperCase()}
          </Badge>
          <Badge variant="primary" size="sm">
            {question.marks} Marks
          </Badge>
        </div>
      </div>

      {/* Question Text */}
      <h3
        style={{
          fontSize: '17px',
          fontWeight: 700,
          color: 'var(--text-primary)',
          margin: 0,
          lineHeight: 1.5,
        }}
      >
        {question.question}
      </h3>

      {/* Answer Options List (Radio Buttons A, B, C, D) */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {question.options.map((optionText, idx) => {
          const isSelected = selectedOption === idx;
          const optionLetter = String.fromCharCode(65 + idx); // A, B, C, D

          return (
            <label
              key={idx}
              htmlFor={`option-${question.id}-${idx}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '14px',
                padding: '14px 18px',
                backgroundColor: isSelected ? 'var(--primary-subtle)' : 'var(--bg-secondary)',
                borderRadius: '12px',
                border: `2px solid ${isSelected ? 'var(--primary)' : 'var(--border-color)'}`,
                cursor: 'pointer',
                transition: 'all 0.15s ease',
              }}
            >
              <input
                type="radio"
                id={`option-${question.id}-${idx}`}
                name={`question-${question.id}`}
                checked={isSelected}
                onChange={() => onSelectOption(idx)}
                style={{
                  width: '18px',
                  height: '18px',
                  accentColor: 'var(--primary)',
                  cursor: 'pointer',
                }}
              />

              <span
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '26px',
                  height: '26px',
                  borderRadius: '6px',
                  backgroundColor: isSelected ? 'var(--primary)' : 'var(--bg-card)',
                  color: isSelected ? '#ffffff' : 'var(--text-secondary)',
                  fontSize: '13px',
                  fontWeight: 700,
                  flexShrink: 0,
                }}
              >
                {optionLetter}
              </span>

              <span
                style={{
                  fontSize: '14px',
                  fontWeight: isSelected ? 600 : 400,
                  color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                  lineHeight: 1.4,
                }}
              >
                {optionText}
              </span>
            </label>
          );
        })}
      </div>
    </Card>
  );
};

