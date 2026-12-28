import {
  CertificationItem,
  EducationItem,
  ExperienceItem,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Sujay B',
  location: 'Bengaluru / Mysuru, Karnataka, India',
  heroHeadline: "Hi, I'm Sujay. I build software that solves real problems.",
  heroSupporting:
    'Information Science and Engineering student at NIE Mysuru, focused on Python full-stack development, backend systems, machine learning and practical software applications.',
  careerDirection:
    'Software Development, Python Full-Stack Development, Backend Engineering, AI/ML Applications, and Geospatial Software',
  availability:
    'Seeking software development internships and fresher roles in Karnataka (Bengaluru and Mysuru).',
  aboutParagraphs: [
    'I am an Information Science and Engineering undergraduate at The National Institute of Engineering (NIE), Mysuru (2024–2027), building on an earlier Diploma in Engineering (2021–2024) from Government Polytechnic Channasandra, Bengaluru.',
    'My transition from civil and infrastructure telemetry into software engineering shaped how I approach code: I focus on building complete, end-to-end systems rather than isolated classroom programs—combining Python backends, relational databases, payment and messaging integrations, and applied machine learning.',
    'Across my projects, I have engineered a full-stack temple seva booking and payment platform with reservation locking and webhook verification, as well as a satellite-imagery machine learning platform analyzing surface heating across all 65 Mysuru City Corporation wards.',
  ],
  contact: {
    phone: '+91 9353248353',
    phoneHref: 'tel:+919353248353',
    primaryEmail: 'sujay15042005@gmail.com',
    collegeEmail: '2024lis_sujayb_d@nie.ac.in',
    github: 'https://github.com/sujay646584-suju',
    githubHandle: 'github.com/sujay646584-suju',
    portfolioUrl: 'https://sujay-seven.vercel.app/',
    resumePdfUrl: '/resume/Sujay_B_Professional_Resume.pdf',
  },
  experience: [
    {
      organization: 'Bangalore Water Supply and Sewerage Board (BWSSB)',
      role: 'Engineering Intern — Operations & Telemetry',
      period: 'January 2024 – April 2024',
      location: 'Bengaluru, India',
      highlights: [
        'Processed and analysed operational telemetry data streams from public infrastructure facilities.',
        'Prepared structured technical reports on system performance and anomalies.',
      ],
    },
  ] as ExperienceItem[],
  education: [
    {
      degree: 'B.E. in Information Science and Engineering',
      institution: 'The National Institute of Engineering, Mysuru',
      location: 'Mysuru, Karnataka',
      period: '2024 – 2027',
    },
    {
      degree: 'Diploma in Engineering',
      institution: 'Government Polytechnic Channasandra, Bengaluru',
      location: 'Bengaluru, Karnataka',
      period: '2021 – 2024',
    },
  ] as EducationItem[],
  certifications: [
    {
      title: 'Introduction to DevOps',
      issuer: 'IBM (Coursera)',
    },
    {
      title: 'Data Structures in C',
      issuer: 'Coursera',
    },
    {
      title: 'IS/IT Project Management',
      issuer: 'University of Minnesota (Coursera)',
    },
  ] as CertificationItem[],
};
