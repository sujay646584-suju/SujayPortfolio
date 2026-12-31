import {
  CertificationItem,
  EducationItem,
  ExperienceItem,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Sujay B.',
  shortName: 'Sujay',
  location: 'Mysuru, Karnataka, India',
  heroGreeting: "Hi, I'm Sujay.",
  heroHeadline: 'I build practical software products and intelligent applications.',
  heroRoleLine:
    'Information Science & Engineering student · Full-Stack Development · AI/ML',
  aboutSummary:
    'I am an Information Science and Engineering undergraduate at The National Institute of Engineering (NIE), Mysuru. I focus on building end-to-end software systems—from relational databases and Python APIs to responsive React interfaces and applied machine learning—solving real-world problems rather than toy demos.',
  aboutGoals:
    'Currently seeking Software Engineering, Full-Stack, Python, React, or AI/ML internship and entry-level opportunities.',
  contact: {
    primaryEmail: 'sujay15042005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/sujay-b-lised-74a4593a0/',
    github: 'https://github.com/sujay646584-suju',
    githubHandle: 'github.com/sujay646584-suju',
    portfolioUrl: 'https://sujay-seven.vercel.app/',
    resumePdfUrl: '/resume/Sujay_B_Professional_Resume.pdf',
  },
  experience: [
    {
      organization: 'Bangalore Water Supply and Sewerage Board (BWSSB)',
      role: 'Engineering Intern — Operations & Telemetry',
      period: 'Jan 2024 – Apr 2024',
      location: 'Bengaluru, India',
      highlights: [
        'Analysed operational telemetry data streams from public infrastructure facilities and prepared technical performance reports.',
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: 'B.E. Information Science & Engineering',
      institution: 'The National Institute of Engineering (NIE)',
      location: 'Mysuru, Karnataka',
      period: '2024 – 2027',
    },
    {
      degree: 'Diploma in Engineering',
      institution: 'Government Polytechnic Channasandra',
      location: 'Bengaluru, Karnataka',
      period: '2021 – 2024',
    },
  ] as EducationItem[],
  certifications: [
    { title: 'Introduction to DevOps', issuer: 'IBM (Coursera)' },
    { title: 'Data Structures in C', issuer: 'Coursera' },
    { title: 'IS/IT Project Management', issuer: 'University of Minnesota' },
  ] as CertificationItem[],
};
