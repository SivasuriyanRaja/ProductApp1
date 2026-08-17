/**
 * ================================================================
 * MOCK DATA: `mockDashboardData`
 * ================================================================
 *
 * PURPOSE:
 * Deterministic frontend mock data feed powering the Job Seeker Dashboard.
 *
 * CONTAINS:
 * - `resumeScore`: ATS resume compatibility score object (imported from `mockResumeData.ts`)
 * - `upcomingTest`: Assessment reminder (`Java + DSA Assessment`)
 * - `recommendedJobs`: 6 realistic job match items with match percentages (`79% - 96%`)
 * - `leaderboards`: District (#12 Ernakulam), State (#184 Kerala), and National (#2431 India) candidate ranks
 * - `notifications`: 5 interactive alert notification items
 *
 * USED BY:
 * - `DashboardView.tsx` (`src/features/dashboard/components/DashboardView.tsx`)
 *
 * IMPLEMENTATION STATUS:
 * Mock Dataset / Integration-Ready for `/api/dashboard` backend REST endpoint.
 * ================================================================
 */

import type { DashboardData } from '../types/dashboard';
import { mockATSScore } from '@/features/resume/data/mockResumeData';

export const mockDashboardData: DashboardData = {
  // ATS Resume score imported from mockResumeData
  resumeScore: mockATSScore,

  // Scheduled upcoming assessment test
  upcomingTest: {
    id: 'test_101',
    title: 'Java + DSA Assessment',
    skillsCovered: ['Java', 'DSA', 'Problem Solving', 'Algorithms'],
    date: 'Sunday, Aug 10',
    time: '10:00 AM IST',
    status: 'Upcoming',
    importanceMessage:
      'Top performers will be ranked district-wise, state-wise, and nationally to gain priority recruiter visibility.',
    isRegistered: true,
  },

  // Recommended job recommendations list
  recommendedJobs: [
    {
      id: 'job_1',
      title: 'Software Developer (Frontend / React)',
      company: 'AstraTech Solutions',
      district: 'Ernakulam',
      location: 'Kochi, Kerala',
      requiredSkills: ['React.js', 'TypeScript', 'HTML5 & CSS3', 'RESTful APIs'],
      experienceLevel: 'Fresher',
      jobType: 'Full-time',
      workMode: 'On-site',
      matchPercentage: 94,
      salary: '₹4.5 - ₹6.5 LPA',
      postedDate: '2 days ago',
    },
    {
      id: 'job_2',
      title: 'Junior Full Stack Engineer',
      company: 'NextGen Digital Systems',
      district: 'Trichy',
      location: 'Tiruchirappalli, Tamil Nadu',
      requiredSkills: ['Java', 'React.js', 'PostgreSQL & SQL', 'Git'],
      experienceLevel: 'Fresher',
      jobType: 'Full-time',
      workMode: 'On-site',
      matchPercentage: 91,
      salary: '₹5.0 - ₹7.0 LPA',
      postedDate: '1 day ago',
    },
    {
      id: 'job_3',
      title: 'Associate React Developer',
      company: 'CyberCloud Technologies',
      district: 'Chennai',
      location: 'Chennai, Tamil Nadu',
      requiredSkills: ['React.js', 'JavaScript (ES6+)', 'HTML5 & CSS3'],
      experienceLevel: '0-1 Years',
      jobType: 'Full-time',
      workMode: 'Hybrid',
      matchPercentage: 88,
      salary: '₹4.0 - ₹5.5 LPA',
      postedDate: '3 days ago',
    },
    {
      id: 'job_4',
      title: 'Frontend Engineering Intern',
      company: 'Innovate Labs India',
      district: 'Ernakulam',
      location: 'Kochi, Kerala',
      requiredSkills: ['TypeScript', 'React.js', 'Git & GitHub Workflow'],
      experienceLevel: 'Fresher',
      jobType: 'Internship',
      workMode: 'On-site',
      matchPercentage: 96,
      salary: '₹18,000 / month',
      postedDate: 'Just now',
    },
    {
      id: 'job_5',
      title: 'Cross-Platform App Developer',
      company: 'MobileX Solutions',
      district: 'Bengaluru',
      location: 'Bengaluru, Karnataka',
      requiredSkills: ['Capacitor / Cross-Platform', 'React.js', 'TypeScript'],
      experienceLevel: '1-3 Years',
      jobType: 'Full-time',
      workMode: 'Remote',
      matchPercentage: 84,
      salary: '₹6.0 - ₹8.5 LPA',
      postedDate: '4 days ago',
    },
    {
      id: 'job_6',
      title: 'Backend API Developer Trainee',
      company: 'DataCore Systems',
      district: 'Trichy',
      location: 'Tiruchirappalli, Tamil Nadu',
      requiredSkills: ['Node.js & Express', 'PostgreSQL & SQL', 'RESTful APIs'],
      experienceLevel: 'Fresher',
      jobType: 'Full-time',
      workMode: 'On-site',
      matchPercentage: 79,
      salary: '₹4.0 - ₹5.0 LPA',
      postedDate: '5 days ago',
    },
  ],

  // Candidate regional leaderboard rankings
  leaderboards: {
    district: {
      level: 'district',
      locationName: 'Ernakulam',
      rank: 12,
      totalCandidates: 1450,
      isCompleted: true,
      score: 88,
      encouragingMessage: 'You are currently ranked #12 out of 1,450 candidates in your district.',
    },
    state: {
      level: 'state',
      locationName: 'Kerala',
      rank: 184,
      totalCandidates: 28400,
      isCompleted: true,
      score: 88,
      encouragingMessage: 'You are currently ranked #184 out of 28,400 candidates in Kerala.',
    },
    national: {
      level: 'national',
      locationName: 'India',
      rank: 2431,
      totalCandidates: 412000,
      isCompleted: true,
      score: 88,
      encouragingMessage: 'You are currently ranked #2,431 out of 412,000 candidates nationally.',
    },
  },

  // Notification items feed
  notifications: [
    {
      id: 'notif_1',
      type: 'assessment',
      title: 'Upcoming Assessment Tomorrow',
      message: 'Your Java + DSA Assessment is scheduled for Sunday at 10:00 AM IST.',
      timestamp: '2 hours ago',
      isRead: false,
      actionLabel: 'View Test Details',
    },
    {
      id: 'notif_2',
      type: 'job',
      title: 'New High Job Match (96%)',
      message: 'Innovate Labs India posted Frontend Engineering Intern matching your React & TypeScript skills.',
      timestamp: '5 hours ago',
      isRead: false,
      actionLabel: 'View Job',
    },
    {
      id: 'notif_3',
      type: 'ranking',
      title: 'District Ranking Improved',
      message: 'Great progress! You moved up from #18 to #12 in Ernakulam district.',
      timestamp: '1 day ago',
      isRead: true,
      actionLabel: 'View Leaderboard',
    },
    {
      id: 'notif_4',
      type: 'profile',
      title: 'Profile Optimization Tip',
      message: 'Adding 1 more project link will push your profile completion to 90%+.',
      timestamp: '2 days ago',
      isRead: true,
      actionLabel: 'Update Profile',
      actionTarget: '/profile',
    },
    {
      id: 'notif_5',
      type: 'ranking',
      title: 'State Leaderboard Updated',
      message: 'You are now ranked #184 overall in Kerala state rankings.',
      timestamp: '3 days ago',
      isRead: true,
      actionLabel: 'Check Rankings',
    },
  ],
};

