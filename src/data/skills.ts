import { SkillGroup } from '../types/portfolio';

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    items: [
      { name: 'Python', projects: ['Urban Heat Hotspot Detection', 'DivyaSeva', "SH's ನಾಟಿ ರುಚಿ"] },
      { name: 'TypeScript', projects: ['Urban Heat Hotspot Detection'] },
      { name: 'Java', projects: ['MysuruSOS', 'Online College Voting System'] },
      { name: 'JavaScript', projects: ["SH's ನಾಟಿ ರುಚಿ"] },
      { name: 'SQL', projects: ['DivyaSeva', "SH's ನಾಟಿ ರುಚಿ", 'Online College Voting System'] },
      { name: 'C', projects: ['Academic Foundation'] },
    ],
  },
  {
    category: 'Backend & Web Frameworks',
    items: [
      { name: 'FastAPI', projects: ['Urban Heat Hotspot Detection'] },
      { name: 'Django', projects: ['DivyaSeva', "SH's ನಾಟಿ ರುಚಿ"] },
      { name: 'React 18', projects: ['Urban Heat Hotspot Detection'] },
      { name: 'Tailwind CSS', projects: ['Urban Heat Hotspot Detection', 'Portfolio'] },
      { name: 'HTML / CSS / Bootstrap', projects: ["SH's ನಾಟಿ ರುಚಿ"] },
      { name: 'JSP / Servlets / JDBC', projects: ['Online College Voting System'] },
      { name: 'Flask', projects: ['General Backend Tooling'] },
    ],
  },
  {
    category: 'Databases & Cloud Services',
    items: [
      { name: 'PostgreSQL', projects: ['DivyaSeva', "SH's ನಾಟಿ ರುಚಿ"] },
      { name: 'MySQL', projects: ['Online College Voting System'] },
      { name: 'SQLite', projects: ["SH's ನಾಟಿ ರುಚಿ"] },
      { name: 'Firebase (Auth, Firestore, FCM)', projects: ['MysuruSOS'] },
    ],
  },
  {
    category: 'AI, ML & Geospatial',
    items: [
      { name: 'Random Forest / Rasterio / PyProj', projects: ['Urban Heat Hotspot Detection'] },
      { name: 'Google Earth Engine & Leaflet', projects: ['Urban Heat Hotspot Detection'] },
      { name: 'Scikit-learn / Jupyter Notebook', projects: ['ML Workflows'] },
      { name: 'Transformers / YOLOv8', projects: ['AI Toolset'] },
    ],
  },
  {
    category: 'Mobile, Integrations & Tools',
    items: [
      { name: 'Android Studio / XML / OpenStreetMap', projects: ['MysuruSOS'] },
      { name: 'Razorpay & Meta WhatsApp Cloud API', projects: ['DivyaSeva'] },
      { name: 'Git & GitHub', projects: ['Urban Heat Hotspot Detection', 'DivyaSeva', "SH's ನಾಟಿ ರುಚಿ"] },
      { name: 'Docker & Docker Compose', projects: ['Urban Heat Hotspot Detection'] },
      { name: 'Power BI & Excel', projects: ['Data Analytics Toolset'] },
    ],
  },
];
