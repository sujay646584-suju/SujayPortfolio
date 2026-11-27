import { EducationItem } from '../types/portfolio';

export const PROFILE = {
  name: 'Sujay B',
  headline: 'Software Developer | Python | Full Stack Development | AI/ML',
  location: 'Mysuru & Bengaluru, Karnataka, India',
  summary:
    'Information Science and Engineering undergraduate at The National Institute of Engineering (NIE), Mysuru, with a prior Diploma in Civil Engineering. Focused on building practical software across Python backends (FastAPI, Django), React + TypeScript web applications, Android mobile apps, and applied machine learning workflows.',
  interests: [
    'Python',
    'Java',
    'Django',
    'React',
    'FastAPI',
    'Machine Learning',
    'AI',
    'Database Development',
  ],
  contact: {
    // Replace empty strings or placeholders with your verified links before publishing
    email: '',
    emailPlaceholder: '[Add Email Address]',
    github: '',
    githubPlaceholder: '[Add GitHub Profile URL]',
    linkedin: '',
    linkedinPlaceholder: '[Add LinkedIn Profile URL]',
    resumePdfUrl: '', // e.g. '/resume/Sujay_B_Resume.pdf' once placed in public/resume/
  },
  education: [
    {
      degree: 'B.E. in Information Science and Engineering',
      institution: 'The National Institute of Engineering (NIE)',
      location: 'Mysuru, Karnataka',
      period: '2024 – Present',
    },
    {
      degree: 'Diploma in Civil Engineering',
      institution: 'Government Polytechnic, Channasandra',
      location: 'Bengaluru, Karnataka',
      period: 'Completed',
      score: '77%',
    },
  ] as EducationItem[],
};
