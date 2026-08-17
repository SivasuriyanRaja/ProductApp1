/**
 * ================================================================
 * MOCK DATA: `initialMockProfile`
 * ================================================================
 *
 * PURPOSE:
 * Initial candidate profile dataset populating candidate profile, resume sync, and dashboard readiness calculations.
 *
 * CONTAINS:
 * - `personalInfo`: Personal contact info, role title, preferred job role, location (`Ernakulam`), and bio
 * - `education`: B.Tech (CUSAT) and HSC education records
 * - `skills`: 10 technical skill items with verified source badges
 * - `projects`: 3 featured portfolio projects with GitHub and Live Demo links
 * - `experience`: 2 work experience entries (TechNovate & OpenSource Community)
 * - `certificates`: 3 professional certs (Meta Front-End, AWS CCP, Frontend Masters)
 * - `professionalProfiles`: 6 external links (LinkedIn, GitHub, Portfolio, LeetCode, etc.)
 * - `settings`: Candidate preference toggles
 *
 * USED BY:
 * - `ProfileView.tsx` (`src/features/profile/components/ProfileView.tsx`)
 * - `DashboardView.tsx` (`src/features/dashboard/components/DashboardView.tsx`)
 *
 * IMPLEMENTATION STATUS:
 * Mock Dataset / Integration-Ready for `/api/profile` backend REST endpoint.
 * ================================================================
 */

import type { CompleteJobSeekerProfile } from '@/types/profile';

/**
 * Initial candidate profile master dataset.
 */
export const initialMockProfile: CompleteJobSeekerProfile = {
  // Candidate personal information & contact details
  personalInfo: {
    id: 'usr_101',
    fullName: 'Arjun V. Nair',
    role: 'Associate Software Engineer & Frontend Specialist',
    status: 'Actively Looking for Opportunities',
    district: 'Ernakulam',
    location: 'Kochi, Kerala, India',
    email: 'arjun.v.nair@example.com',
    phone: '+91 98765 43210',
    dateOfBirth: '2002-05-14',
    gender: 'Male',
    preferredJobRole: 'Frontend Engineer / Full Stack React Developer',
    bio: 'Passionate frontend software developer with expertise in building responsive, web and mobile applications using React, TypeScript, and modern UI design systems. Eager to solve real-world problems with clean, scalable code.',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
  },

  // Academic qualifications history
  education: [
    {
      id: 'edu_1',
      institution: 'Cochin University of Science and Technology (CUSAT)',
      degree: 'Bachelor of Technology (B.Tech)',
      department: 'Computer Science and Engineering',
      startYear: 2021,
      graduationYear: 2025,
      cgpa: 8.85,
      maxCgpa: 10.0,
    },
    {
      id: 'edu_2',
      institution: 'St. Joseph Higher Secondary School',
      degree: 'Higher Secondary Education (HSC)',
      department: 'Computer Science Stream',
      startYear: 2019,
      graduationYear: 2021,
      cgpa: 9.4,
      maxCgpa: 10.0,
    },
  ],

  // Technical skills inventory
  skills: [
    {
      id: 'skl_1',
      name: 'React.js',
      category: 'Frontend',
      level: 'Expert',
      isVerified: true,
      verificationSource: 'Skill Assessment Test',
    },
    {
      id: 'skl_2',
      name: 'TypeScript',
      category: 'Languages',
      level: 'Advanced',
      isVerified: true,
      verificationSource: 'Platform Verified',
    },
    {
      id: 'skl_3',
      name: 'JavaScript (ES6+)',
      category: 'Languages',
      level: 'Expert',
      isVerified: true,
      verificationSource: 'Assessment Passed',
    },
    {
      id: 'skl_4',
      name: 'HTML5 & CSS3',
      category: 'Frontend',
      level: 'Expert',
      isVerified: true,
      verificationSource: 'Platform Verified',
    },
    {
      id: 'skl_5',
      name: 'TanStack Query / Router',
      category: 'Frontend State',
      level: 'Advanced',
      isVerified: false,
    },
    {
      id: 'skl_6',
      name: 'Capacitor / Cross-Platform',
      category: 'Mobile Development',
      level: 'Intermediate',
      isVerified: false,
    },
    {
      id: 'skl_7',
      name: 'Node.js & Express',
      category: 'Backend',
      level: 'Intermediate',
      isVerified: true,
      verificationSource: 'Course Certificate',
    },
    {
      id: 'skl_8',
      name: 'PostgreSQL & SQL',
      category: 'Database',
      level: 'Intermediate',
      isVerified: false,
    },
    {
      id: 'skl_9',
      name: 'Git & GitHub Workflow',
      category: 'Tools & DevOps',
      level: 'Advanced',
      isVerified: true,
      verificationSource: 'Verified Contributor',
    },
    {
      id: 'skl_10',
      name: 'RESTful APIs & GraphQL',
      category: 'Architecture',
      level: 'Advanced',
      isVerified: true,
      verificationSource: 'Assessment Passed',
    },
  ],

  // Portfolio software projects
  projects: [
    {
      id: 'proj_1',
      name: 'Job Seeker Portal & Smart Matcher',
      description:
        'A mobile-first employment platform matching regional job seekers with curated employer opportunities. Built with high performance UI components, dark theme support, and offline capabilities.',
      technologies: ['React', 'TypeScript', 'Vite', 'TanStack Router', 'Capacitor', 'CSS Variables'],
      githubUrl: 'https://github.com/example/job-seeker-portal',
      liveDemoUrl: 'https://jobseeker-portal-demo.example.com',
      startDate: '2024-11',
      endDate: 'Present',
    },
    {
      id: 'proj_2',
      name: 'Campus Placement & Analytics Dashboard',
      description:
        'Interactive analytics dashboard for university placement cells to track recruitment drives, student interview pipelines, and hiring offer metrics.',
      technologies: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS', 'Node.js'],
      githubUrl: 'https://github.com/example/campus-placement-dashboard',
      liveDemoUrl: 'https://placement-analytics.example.com',
      startDate: '2024-05',
      endDate: '2024-09',
    },
    {
      id: 'proj_3',
      name: 'Decentralized Credential Verification System',
      description:
        'Web application enabling academic institutions to issue tamper-proof digital degree certificates with instant QR verification for recruiters.',
      technologies: ['TypeScript', 'React', 'Ethers.js', 'Solidity', 'IPFS'],
      githubUrl: 'https://github.com/example/credential-verifier',
      startDate: '2024-01',
      endDate: '2024-04',
    },
  ],

  // Work experience history
  experience: [
    {
      id: 'exp_1',
      company: 'TechNovate Solutions',
      role: 'Frontend Developer Intern',
      location: 'Kochi, Kerala (Hybrid)',
      startDate: 'Jun 2024',
      endDate: 'Nov 2024',
      isCurrent: false,
      description:
        'Developed client-facing dashboard modules, integrated GraphQL APIs, and improved web app accessibility scores to meet WCAG 2.1 AA standards.',
      achievements: [
        'Reduced page initial load time by 35% using dynamic imports and component memoization.',
        'Built 15+ reusable UI components incorporated into the engineering design system.',
      ],
    },
    {
      id: 'exp_2',
      company: 'OpenSource Community Kerala',
      role: 'Core Frontend Contributor',
      location: 'Remote',
      startDate: 'Jan 2024',
      endDate: 'Present',
      isCurrent: true,
      description:
        'Collaborated with open-source maintainers to build accessibility features and documentation portals for community tech projects.',
      achievements: [
        'Merged 20+ pull requests addressing UI fixes, accessibility labels, and internationalization.',
      ],
    },
  ],

  // Professional certifications
  certificates: [
    {
      id: 'cert_1',
      name: 'Meta Front-End Developer Professional Certificate',
      issuingOrganization: 'Coursera / Meta',
      issueDate: 'August 2024',
      credentialId: 'META-FED-884920',
      credentialUrl: 'https://coursera.org/verify/professional-cert/example-meta-fed',
    },
    {
      id: 'cert_2',
      name: 'AWS Certified Cloud Practitioner',
      issuingOrganization: 'Amazon Web Services',
      issueDate: 'May 2024',
      expiryDate: 'May 2027',
      credentialId: 'AWS-CCP-492019',
      credentialUrl: 'https://aws.amazon.com/verification/example-aws-ccp',
    },
    {
      id: 'cert_3',
      name: 'TypeScript Core & Enterprise Architecture',
      issuingOrganization: 'Frontend Masters',
      issueDate: 'February 2024',
      credentialId: 'FM-TS-39201',
      credentialUrl: 'https://frontendmasters.com/certificates/example-ts',
    },
  ],

  // Social & professional profiles
  professionalProfiles: [
    {
      id: 'prof_1',
      platform: 'LinkedIn',
      url: 'https://linkedin.com/in/arjun-v-nair-demo',
      username: 'arjun-v-nair-demo',
    },
    {
      id: 'prof_2',
      platform: 'GitHub',
      url: 'https://github.com/arjunvnair-demo',
      username: 'arjunvnair-demo',
    },
    {
      id: 'prof_3',
      platform: 'Portfolio Website',
      url: 'https://arjunvnair.dev',
      username: 'arjunvnair.dev',
    },
    {
      id: 'prof_4',
      platform: 'Personal Website',
      url: 'https://blog.arjunvnair.dev',
      username: 'blog.arjunvnair.dev',
    },
    {
      id: 'prof_5',
      platform: 'LeetCode',
      url: 'https://leetcode.com/arjunvnair',
      username: 'arjunvnair (350+ solved)',
    },
    {
      id: 'prof_6',
      platform: 'HackerRank',
      url: 'https://hackerrank.com/arjunvnair',
      username: 'arjunvnair (5★ Problem Solving)',
    },
  ],

  // Application & profile settings
  settings: {
    emailNotifications: true,
    jobAlerts: true,
    profileVisibility: 'public',
    twoFactorEnabled: false,
  },
};

