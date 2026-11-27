import { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    slug: 'urban-heat-hotspot-detection',
    title: 'Machine Learning-Based Urban Heat Hotspot Detection',
    subtitle: 'Geospatial ML & Interactive Web Platform for Mysuru',
    domain: 'Geospatial ML / Full-Stack',
    status: 'completed_github',
    statusLabel: 'Implementation & GitHub Published',
    summary:
      'Geospatial machine learning system identifying urban heat hotspots across Mysuru using 30m Landsat 8/9 imagery, FastAPI tile serving, and a React 18 + Leaflet interface.',
    overview:
      'Built an end-to-end geospatial analytics platform that processes pre-monsoon Landsat 8/9 Collection 2 Level-2 satellite acquisitions for Mysuru, India. A locked Random Forest classifier predicts LST-derived thermal hotspot reference labels using optical indices (NDVI and NDBI) while excluding Land Surface Temperature (LST) from model predictors to prevent target leakage.',
    techStack: [
      'Python',
      'FastAPI',
      'React 18',
      'TypeScript',
      'Leaflet',
      'Tailwind CSS',
      'Google Earth Engine',
      'Rasterio',
      'Docker',
    ],
    highlights: [
      'Processed 8 pre-monsoon Landsat 8/9 scenes (April 1 – May 27, 2023) at 30m spatial resolution (EPSG:32643).',
      'Trained a Random Forest Classifier (100 estimators, max_depth=5) using strictly NDVI and NDBI predictors.',
      'Built dynamic XYZ 256x256 map tile streaming and zonal/hotspot statistics REST endpoints in FastAPI.',
      'Integrated multi-layer interactive geospatial visualization in React 18, TypeScript, and Leaflet with Docker Compose support.',
    ],
    specifications: [
      { label: 'Study Area', value: 'Mysuru, Karnataka, India' },
      { label: 'Spatial Resolution', value: '30 m (UTM Zone 43N / EPSG:32643)' },
      { label: 'Temporal Window', value: 'April 1 – May 27, 2023 (8 Acquisitions)' },
      { label: 'Model', value: 'Random Forest (100 estimators, max_depth=5)' },
      { label: 'Predictors', value: 'NDVI + NDBI only (LST excluded)' },
      { label: 'Deployment Status', value: 'GitHub & Docker verified; live deployment not verified' },
    ],
    githubUrl: 'https://github.com/sujay646584-suju/mysuru-urban-heat-intelligence',
    branch: 'sujay/mysuru-area-analysis',
  },
  {
    slug: 'divyaseva',
    title: 'DivyaSeva',
    subtitle: 'Puja Booking, Devotee Registration & Payment Platform',
    domain: 'Full-Stack Web / Payments',
    status: 'in_progress',
    statusLabel: 'In Progress (Phases 1–8 Done)',
    summary:
      'Django and PostgreSQL web platform for temple puja bookings and devotee registration featuring Razorpay payments and Meta WhatsApp Cloud API integration.',
    overview:
      'A full-stack religious service booking platform designed to manage structured puja registrations, online payments, and administrative workflows. Phases 1–8 of development are completed, with Phases 9–10 currently remaining.',
    techStack: [
      'Python',
      'Django',
      'PostgreSQL',
      'Razorpay',
      'Meta WhatsApp Cloud API',
      'Git & GitHub',
    ],
    highlights: [
      'Individual Puja booking (₹551) and Family Puja booking (₹951, up to 4 members).',
      'Optional Prasada add-on (₹150) with devotee registration and booking identification.',
      'Razorpay payment gateway integration with payment status tracking.',
      'Administrative management dashboard and Meta WhatsApp Cloud API integration.',
    ],
    specifications: [
      { label: 'Current Progress', value: 'Phases 1–8 Completed; Phases 9–10 Remaining' },
      { label: 'Backend & DB', value: 'Python, Django, PostgreSQL' },
      { label: 'Integrations', value: 'Razorpay, Meta WhatsApp Cloud API' },
    ],
    verificationNote: 'Local directory inspection pending; details based on documented project scope.',
  },
  {
    slug: 'mysurusos',
    title: 'MysuruSOS',
    subtitle: 'Android Emergency Response Application',
    domain: 'Mobile / Android',
    status: 'pending_verification',
    statusLabel: 'Pending Verification',
    summary:
      'Android emergency response app connecting users with emergency services via SOS activation, live location sharing, alert logging, and SMS fallback.',
    overview:
      'Native Java Android application built to assist users during emergencies using Firebase cloud services, OpenStreetMap visualization, and device location APIs.',
    techStack: [
      'Java',
      'Android XML',
      'Firebase Auth',
      'Firebase Firestore',
      'Firebase Cloud Messaging',
      'OpenStreetMap',
      'FusedLocationProviderClient',
    ],
    highlights: [
      'SOS activation and emergency alert logging.',
      'Real-time location sharing via LocationManager and FusedLocationProviderClient.',
      'SMS fallback mechanism when an emergency call goes unanswered.',
    ],
    verificationNote: 'Project status and source code repository are pending verification.',
  },
  {
    slug: 'shs-nati-ruchi',
    title: "SH's ನಾಟಿ ರುಚಿ",
    subtitle: 'AI-Powered Cloud Kitchen & Food Ordering Platform',
    domain: 'Full-Stack Web',
    status: 'pending_verification',
    statusLabel: 'Pending Verification',
    summary:
      'Django-based cloud kitchen and online food ordering platform with shopping cart, order tracking, admin dashboard, WhatsApp integration, and AI food recommendations.',
    overview:
      'Web application supporting end-to-end food browsing, cart management, order tracking, administrative controls, and AI-powered meal recommendations.',
    techStack: [
      'Python',
      'Django',
      'HTML',
      'CSS',
      'Bootstrap',
      'JavaScript',
      'SQLite / PostgreSQL',
      'Git',
    ],
    highlights: [
      'Food menu, shopping cart, online ordering, and order tracking.',
      'Admin dashboard, WhatsApp integration, and AI-powered food recommendations.',
    ],
    verificationNote: 'Project status and source code repository are pending verification.',
  },
  {
    slug: 'online-college-voting-system',
    title: 'Online College Voting System',
    subtitle: 'Java Web-Based Campus Election System',
    domain: 'Java Web Application',
    status: 'pending_verification',
    statusLabel: 'Pending Verification',
    summary:
      'Web-based college voting system engineered using the Java EE Servlet/JSP stack with MySQL persistence on Apache Tomcat.',
    overview:
      'Server-side Java web application designed to digitize college election workflows using JSP views, Servlets, JDBC connectivity, and a MySQL relational database.',
    techStack: ['Java', 'JSP', 'Servlets', 'JDBC', 'MySQL', 'Apache Tomcat'],
    highlights: [
      'Built on classic Java web architecture (JSP + Servlets + JDBC).',
      'Backed by MySQL relational storage and Apache Tomcat servlet container.',
    ],
    verificationNote: 'Feature list, completion status, and source repository are pending verification.',
  },
  {
    slug: 'ai-vault',
    title: 'AI Vault',
    subtitle: 'Multimodal AI System',
    domain: 'Artificial Intelligence',
    status: 'pending_verification',
    statusLabel: 'Pending Verification',
    summary:
      'Multimodal AI system. Detailed features and architecture will be published after source code and documentation inspection.',
    overview:
      'A multimodal AI project currently staged in the portfolio inventory. Per accuracy guidelines, technical architecture and supported modalities will be added once the repository is inspected.',
    techStack: ['Pending Source Verification'],
    highlights: [
      'Multimodal AI focus (distinct from ReportMaker).',
      'Architecture and model stack pending source code inspection.',
    ],
    verificationNote: 'Source code and README inspection required before publishing technical details.',
  },
  {
    slug: 'sales-dashboard-analysis',
    title: 'Sales Dashboard Analysis',
    subtitle: 'Data Analytics & Visualization Project',
    domain: 'Data Analytics / BI',
    status: 'pending_verification',
    statusLabel: 'Pending Verification',
    summary:
      'Data analytics and dashboard project. Specific BI tools, dataset scope, and visualizations will be added after artifact verification.',
    overview:
      'A sales data analysis and dashboarding project. Exact tools, dataset metrics, and visual insights are withheld until the underlying dashboard files are verified.',
    techStack: ['Pending Artifact Verification'],
    highlights: [
      'Focused on sales KPI analysis and interactive dashboard reporting.',
      'Tools, dataset, and charts pending file verification.',
    ],
    verificationNote: 'Dashboard files and dataset details required before publishing findings.',
  },
  {
    slug: 'reportmaker',
    title: 'ReportMaker',
    subtitle: 'Automated Project Inspection & Technical Reporting Tool',
    domain: 'Developer Tooling / Automation',
    status: 'pending_verification',
    statusLabel: 'Pending Verification',
    summary:
      'Developer utility intended to inspect academic project folders, identify execution requirements, run authorized tests in a controlled environment, and generate technical reports.',
    overview:
      'Designed as a structured academic project analyzer (distinct from AI Vault) that inspects repository structure, determines setup/execution requirements, suggests and runs authorized tests safely, and compiles technical documentation.',
    techStack: ['Pending Source Verification'],
    highlights: [
      'Project structure inspection and execution requirement identification.',
      'Controlled test case suggestion/execution and automated technical report generation.',
    ],
    verificationNote: 'Implementation status and source code repository are pending verification.',
  },
];
