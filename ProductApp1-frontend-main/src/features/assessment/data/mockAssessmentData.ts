/**
 * ================================================================
 * MOCK DATA: `mockAssessmentData`
 * ================================================================
 *
 * PURPOSE:
 * Deterministic test questions and scoring results feed for the Assessment module.
 *
 * CONTAINS:
 * - `mockAssessment`: Assessment test metadata object (`Java + DSA Assessment`, 10 questions, 30 min)
 * - `mockQuestions`: 10 realistic multiple-choice technical questions with answers, skills, and marks
 * - `mockLeaderboardResults`: District, State, and National ranking percentile calculation data
 * - `mockDefaultResult`: Pre-calculated post-test scorecard result structure
 *
 * USED BY:
 * - `AssessmentContainer.tsx` (`src/features/assessment/components/AssessmentContainer.tsx`)
 *
 * IMPLEMENTATION STATUS:
 * Mock Dataset / Integration-Ready for `/api/assessments` backend REST endpoint.
 * ================================================================
 */

import type {
  Assessment,
  AssessmentQuestion,
  LeaderboardResult,
  AssessmentResult,
} from '../types/assessment';

/**
 * Default assessment metadata object.
 */
export const mockAssessment: Assessment = {
  id: 'test_101',
  title: 'Java + Data Structures & Algorithms Assessment',
  description:
    'Standardized technical evaluation designed to measure core Java programming, algorithmic complexity, object-oriented concepts, and problem-solving skills.',
  durationMinutes: 30,
  totalQuestions: 10,
  totalMarks: 100,
  passingScore: 70,
  skills: ['Java', 'Data Structures', 'Algorithms', 'Problem Solving'],
  targetRoles: ['Java Developer', 'Backend Developer', 'Software Developer'],
  scheduledDate: 'Sunday, Aug 10',
  scheduledTime: '10:00 AM IST',
  status: 'ready',
};

/**
 * 10 multiple-choice technical evaluation questions.
 */
export const mockQuestions: AssessmentQuestion[] = [
  {
    id: 'q1',
    questionNumber: 1,
    question: 'Which of the following data structures operates on a First-In, First-Out (FIFO) basis?',
    options: ['Stack', 'Queue', 'Binary Tree', 'Max Heap'],
    correctOption: 1, // Queue
    skill: 'Data Structures',
    difficulty: 'easy',
    marks: 10,
  },
  {
    id: 'q2',
    questionNumber: 2,
    question: 'What is the worst-case time complexity of Quick Sort algorithm?',
    options: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'],
    correctOption: 2, // O(n²)
    skill: 'Algorithms',
    difficulty: 'medium',
    marks: 10,
  },
  {
    id: 'q3',
    questionNumber: 3,
    question: 'Which keyword in Java is used to prevent a class from being subclassed?',
    options: ['static', 'abstract', 'final', 'synchronized'],
    correctOption: 2, // final
    skill: 'Java',
    difficulty: 'easy',
    marks: 10,
  },
  {
    id: 'q4',
    questionNumber: 4,
    question: 'In Java, which interface does java.util.HashMap implement directly or indirectly?',
    options: ['java.util.Collection', 'java.util.Map', 'java.util.List', 'java.util.Set'],
    correctOption: 1, // Map
    skill: 'Java',
    difficulty: 'easy',
    marks: 10,
  },
  {
    id: 'q5',
    questionNumber: 5,
    question: 'What is the average time complexity for searching an element in a balanced Binary Search Tree (BST)?',
    options: ['O(1)', 'O(n)', 'O(O(log n))', 'O(log n)'],
    correctOption: 3, // O(log n)
    skill: 'Data Structures',
    difficulty: 'medium',
    marks: 10,
  },
  {
    id: 'q6',
    questionNumber: 6,
    question: 'Given an array of size N, what is the minimum number of comparisons required to find both the maximum and minimum element simultaneously using divide & conquer?',
    options: ['2N - 2', '3N/2 - 2', 'N log N', 'N - 1'],
    correctOption: 1, // 3N/2 - 2
    skill: 'Algorithms',
    difficulty: 'hard',
    marks: 10,
  },
  {
    id: 'q7',
    questionNumber: 7,
    question: 'Which garbage collection algorithm phase in Java stops all application threads?',
    options: ['Mark-Sweep', 'Stop-The-World (STW)', 'Incremental Compaction', 'Reference Counting'],
    correctOption: 1, // Stop-The-World (STW)
    skill: 'Java',
    difficulty: 'medium',
    marks: 10,
  },
  {
    id: 'q8',
    questionNumber: 8,
    question: 'How do you detect a cycle in a singly linked list efficiently in O(N) time and O(1) space?',
    options: [
      'Floyd’s Cycle-Finding Algorithm (Two Pointers / Tortoise & Hare)',
      'Depth First Search with Recursion Stack',
      'Storing nodes in a HashSet',
      'Reversing the linked list',
    ],
    correctOption: 0, // Floyd's
    skill: 'Problem Solving',
    difficulty: 'medium',
    marks: 10,
  },
  {
    id: 'q9',
    questionNumber: 9,
    question: 'What happens when an exception is thrown inside a try block with multiple catch blocks and a finally block in Java?',
    options: [
      'Only the matching catch block executes; finally block is skipped',
      'The matching catch block executes first, followed by the finally block',
      'The finally block executes before the catch block',
      'The program terminates immediately without executing finally',
    ],
    correctOption: 1, // matching catch then finally
    skill: 'Java',
    difficulty: 'medium',
    marks: 10,
  },
  {
    id: 'q10',
    questionNumber: 10,
    question: 'Which graph traversal technique uses a Queue data structure internally?',
    options: ['Depth First Search (DFS)', 'Breadth First Search (BFS)', 'Dijkstra’s Algorithm (with PriorityQueue)', 'Topological Sort'],
    correctOption: 1, // BFS
    skill: 'Data Structures',
    difficulty: 'easy',
    marks: 10,
  },
];

/**
 * Regional leaderboard rank percentiles.
 */
export const mockLeaderboardResults: Record<string, LeaderboardResult> = {
  district: {
    level: 'district',
    locationName: 'Trichy',
    rank: 12,
    totalCandidates: 1450,
    percentile: 99.1,
    message: 'Top 1% candidate in Tiruchirappalli district!',
  },
  state: {
    level: 'state',
    locationName: 'Tamil Nadu',
    rank: 184,
    totalCandidates: 28400,
    percentile: 99.3,
    message: 'Ranked #184 out of 28,400 candidates statewide in Tamil Nadu.',
  },
  national: {
    level: 'national',
    locationName: 'India',
    rank: 2431,
    totalCandidates: 412000,
    percentile: 99.4,
    message: 'National percentile of 99.4% across 412,000+ applicants.',
  },
};

/**
 * Pre-calculated scorecard result structure.
 */
export const mockDefaultResult: AssessmentResult = {
  assessmentId: 'test_101',
  score: 80,
  totalMarks: 100,
  percentage: 80,
  passed: true,
  rank: 12,
  totalCandidates: 1450,
  correctCount: 8,
  incorrectCount: 1,
  unansweredCount: 1,
  completedAt: 'Just now',
  skillResults: [
    {
      skill: 'Java',
      totalQuestions: 4,
      correctAnswers: 3,
      score: 30,
      percentage: 75,
      performanceLevel: 'Strong',
    },
    {
      skill: 'Data Structures',
      totalQuestions: 3,
      correctAnswers: 3,
      score: 30,
      percentage: 100,
      performanceLevel: 'Excellent',
    },
    {
      skill: 'Algorithms',
      totalQuestions: 2,
      correctAnswers: 1,
      score: 10,
      percentage: 50,
      performanceLevel: 'Good',
    },
    {
      skill: 'Problem Solving',
      totalQuestions: 1,
      correctAnswers: 1,
      score: 10,
      percentage: 100,
      performanceLevel: 'Excellent',
    },
  ],
};

