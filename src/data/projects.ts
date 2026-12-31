import { ProjectItem } from '../types/portfolio';

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    slug: 'divyaseva',
    title: 'DivyaSeva — Temple Seva & Home Pooja Booking Platform',
    subtitle: 'Full-Stack Booking, Payment & Role-Based Operations System',
    domain: 'Full-Stack Web · Payments & Workflows',
    status: 'live',
    statusLabel: 'Live Application',
    summary:
      'A full-stack temple seva and home pooja booking platform designed to simplify devotee registration, booking management and online payments through separate booking workflows and role-based dashboards.',
    mainContribution:
      'Engineered separate temple seva and home pooja booking workflows, 15-minute reservation locking, PostgreSQL booking/payment schemas, Razorpay signature & webhook verification, role-based dashboards, and WhatsApp Cloud API notifications.',
    techStack: ['Python', 'Django', 'PostgreSQL', 'Razorpay', 'WhatsApp Cloud API'],
    thumbnail: '/images/projects/divyaseva-home.png',
    thumbnailAlt: 'DivyaSeva live temple seva booking platform interface',
    liveUrl: 'https://65-1-58-28.sslip.io/',
    problemStatement:
      'Devotees booking temple sevas and home poojas often face fragmented manual coordination, double-booked time slots, unclear payment confirmation, and lack of structured communication across temple managers, partners, and priests.',
    objectives: [
      'Provide separate, clear booking workflows for temple sevas and home pooja requests.',
      'Prevent concurrent double-booking through time-slot availability checks and reservation locking.',
      'Ensure reliable, duplicate-free online payments with Razorpay signature and webhook verification.',
      'Support role-based operational dashboards for customers, managers, temple partners, and priests.',
    ],
    architecture: [
      'Python & Django server-rendered web application with modular workflow routing and multi-language support.',
      'PostgreSQL relational schema modeling bookings, time slots, family devotee details, payments, refunds, and notifications.',
      'Razorpay checkout integration backed by server-side signature verification, webhook handling, and idempotent payment processing.',
      'WhatsApp Cloud API integration for automated booking confirmations and ritual updates.',
    ],
    methodology: [
      {
        title: 'Reservation Locking & Slot Integrity',
        description:
          'Implements time-slot availability management and 15-minute reservation locks so two devotees cannot claim the same slot simultaneously during checkout.',
      },
      {
        title: 'Idempotent Razorpay Payment Processing',
        description:
          'Combines client-return signature verification with asynchronous Razorpay webhook verification and idempotency guards to prevent duplicate payment records.',
      },
      {
        title: 'Role-Based Dashboards',
        description:
          'Dedicated views and permissions for customers, managers, temple partners, and priests to track bookings, assignments, and fulfillment status.',
      },
    ],
    testing: [
      'Automated Django test suite covering booking workflows, reservation locking, and payment state transitions.',
      'Live HTTP 200 verification across core routes including campaign details, seva explorer, calendar, shop, and seva-on-demand.',
    ],
    screenshots: [
      {
        src: '/images/projects/divyaseva-home.png',
        alt: 'DivyaSeva Live Application Homepage',
        caption: 'Live DivyaSeva homepage showing featured seva campaign, navigation, and booking CTA.',
      },
    ],
  },
  {
    slug: 'urban-heat-hotspot-detection',
    title: 'Mysuru Urban Heat Intelligence & Climate Action Platform',
    academicTitle:
      'Machine Learning-Based Urban Heat Hotspot Detection Using LST, NDVI and NDBI from Landsat Imagery',
    subtitle: 'Geospatial ML Pipeline & Interactive 65-Ward Analytics Dashboard',
    domain: 'Geospatial ML · FastAPI + React/TypeScript',
    status: 'live_warmup',
    statusLabel: 'Live Application (Render Cold-Start Note)',
    statusNote:
      'Frontend and FastAPI backend are live and verified across all dashboard views; initial requests after inactivity may take a few seconds while the free-tier Render API wakes up.',
    summary:
      'Processed Landsat 8/9 Collection 2 Level-2 satellite imagery to analyze historical surface-heating patterns across all 65 Mysuru City Corporation wards, served through a FastAPI raster tile backend and React/TypeScript/Leaflet dashboard.',
    mainContribution:
      'Built the Landsat 8/9 processing pipeline (QA_PIXEL masking, LST, NDVI, NDBI), Random Forest hotspot classifier, multi-temporal persistence & Getis-Ord Gi* analysis, FastAPI XYZ tile server, and 65-ward React/Leaflet intelligence platform.',
    techStack: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Leaflet',
      'Random Forest',
      'Landsat 8/9',
    ],
    thumbnail: '/images/projects/urban-heat-lst.png',
    thumbnailAlt: 'Mysuru Urban Heat Intelligence interactive LST raster map and ward boundaries',
    liveUrl: 'https://mysuru-urban-heat-intelligence-fron.vercel.app/',
    githubUrl: 'https://github.com/sujay646584-suju/mysuru-urban-heat-intelligence',
    branch: 'sujay/mysuru-area-analysis',
    apiDocsUrl: 'https://mysuru-urban-heat-api.onrender.com/docs',
    problemStatement:
      'Urban planners and civic bodies need ward-level spatial visibility into recurring surface-heat hotspots rather than coarse citywide averages, while avoiding target leakage when modeling thermal risk from optical land-cover indices.',
    objectives: [
      'Process multi-temporal Landsat 8/9 Collection 2 Level-2 scenes over Mysuru with QA_PIXEL cloud masking.',
      'Derive Land Surface Temperature (LST), NDVI (vegetation), and NDBI (built-up) at 30m spatial resolution.',
      'Train a Random Forest classifier using optical indices (NDVI, NDBI) while excluding LST from model predictors.',
      'Analyze multi-temporal hotspot persistence and exploratory Getis-Ord Gi* spatial clustering across all 65 MCC wards.',
      'Deliver an interactive web platform with dynamic raster tiles, ward rankings, and CSV/Excel/Print-to-PDF reports.',
    ],
    architecture: [
      'Python FastAPI REST backend serving 35+ v1 endpoints including metadata, zonal/hotspot/persistence/Gi* statistics, 65-ward intelligence, and dynamic 256x256 XYZ PNG raster tiles.',
      'React 18 + TypeScript + Tailwind CSS frontend with Leaflet interactive mapping over CARTO Voyager / OpenStreetMap basemaps and MCC ward boundary overlays.',
      'Multi-view analytics covering Overview, LST, NDVI, NDBI, Hotspots (Probability & Classification), Persistence, Gi* Clustering, Ward Dashboard, Temporal Analysis, Planning, Reports, and Methodology.',
    ],
    dataSources: [
      'Landsat 8/9 Collection 2 Level-2 Surface Reflectance & Surface Temperature imagery (30m spatial resolution, EPSG:32643).',
      '8 pre-monsoon reference acquisitions (April 1 – May 27, 2023) plus 25 historical acquisitions (2024–2026) for temporal trend analysis.',
      'Mysuru City Corporation (MCC) 65-ward administrative boundary polygons.',
    ],
    methodology: [
      {
        title: 'LST, NDVI & NDBI Derivation',
        description:
          'Applies QA_PIXEL cloud masking and scale factors to compute NDVI (vegetation density), NDBI (built-up intensity), and historical satellite-derived Land Surface Temperature (LST).',
      },
      {
        title: 'Random Forest Classification (Predictor Decoupling)',
        description:
          'Random Forest classifier trained strictly on NDVI and NDBI optical predictors to estimate LST-derived thermal hotspot reference labels—excluding LST from input features to prevent target leakage.',
      },
      {
        title: 'Hotspot Persistence & Getis-Ord Gi* Clustering',
        description:
          'Tracks multi-temporal hotspot recurrence across acquisitions and runs exploratory Getis-Ord Gi* spatial autocorrelation to distinguish chronic hotspots from coldspots.',
      },
    ],
    findings: [
      { metric: '65 MCC Wards', detail: 'Full ward-level comparison and ranking across Mysuru City Corporation.' },
      { metric: '11.03 km² (8.37%)', detail: 'Persistent hotspots in the wider valid built-up analysis domain.' },
      { metric: '2.41 km² (2.79%)', detail: 'Persistent hotspot area within MCC ward boundaries (rasterized area).' },
      { metric: 'Ward 33 — Ajizsait Nagara', detail: '76.62% persistent hotspot coverage and 39.95°C mean LST.' },
      { metric: 'Ward 32 & Ward 31', detail: '43.18% (Ward 32) and 38.70% (Ward 31) persistent hotspot coverage.' },
      { metric: 'Ward 21 — Gangothri', detail: '33.67°C mean LST and 0.07% persistent hotspot coverage.' },
    ],
    findingsNote:
      'Important: All temperature values represent historical satellite-derived Land Surface Temperature (LST) findings, not live ambient air-temperature readings.',
    testing: [
      'Backend Pytest API test suite and spatial holdout / historical transfer model evaluation.',
      'Verified live production routes (Overview, LST, NDVI, NDBI, Hotspots, Persistence, Gi*, Ward Dashboard, Temporal, Planning, Reports, Methodology) and Swagger API docs.',
    ],
    limitations: [
      'Free-tier Render backend experiences cold-start latency after periods of inactivity before returning live API telemetry.',
      '30m Landsat resolution captures surface temperature patterns rather than street-level microclimate air temperature.',
    ],
    futureScope: [
      'Always-warm backend hosting or pre-computed static tile CDN caching to eliminate cold-start delays.',
      'Integration of higher-frequency Sentinel-2 / ECOSTRESS observations for finer temporal monitoring.',
    ],
    screenshots: [
      {
        src: '/images/projects/urban-heat-lst.png',
        alt: 'Mysuru Urban Heat Intelligence LST Map View',
        caption: 'Interactive Land Surface Temperature (LST) raster overlay across Mysuru with 65 MCC ward boundaries.',
      },
      {
        src: '/images/projects/urban-heat-wards.png',
        alt: 'Mysuru Urban Heat Intelligence 65-Ward Ranking Dashboard',
        caption: '65-ward comparison and ranking dashboard highlighting Ward 33 (Ajizsait Nagara) and Ward 21 (Gangothri).',
      },
    ],
  },
  {
    slug: 'vidyapath',
    title: 'VidyaPath — School Management & Student Discovery Platform',
    subtitle: 'Every Student Has a Journey. Bilingual School ERP & Holistic Student Development',
    domain: 'Full-Stack Web · EdTech · Next.js + Supabase',
    status: 'live',
    statusLabel: 'Live Application',
    statusNote:
      'Public school website, bilingual English & Kannada UI, and QR certificate verification are open to all visitors without login. Administrator, Teacher, Student, and Parent portals are strictly protected by Supabase Auth and PostgreSQL Row Level Security.',
    summary:
      'VidyaPath is a bilingual (English & Kannada) school management and student development platform that brings academic administration, subject-wise attendance, examination results, parent communication, and extracurricular discovery into one unified application.',
    mainContribution:
      'Architected the Next.js 15 App Router application, 4 role-protected portals (Admin, Teacher/Mentor, Student, Parent), one-tap subject-wise attendance with DB-enforced duplicate prevention, 12-domain Interest Explorer, 30-second Mentor Check-ins, QR-verifiable certificates, NEP 2020-inspired Holistic Progress Card, and 33-table Supabase PostgreSQL + RLS schema.',
    techStack: [
      'Next.js 15',
      'React',
      'TypeScript',
      'Tailwind CSS',
      'Supabase',
      'PostgreSQL',
      'Row Level Security',
      'Recharts',
      'Vercel',
    ],
    thumbnail: '/images/projects/vidyapath-home.png',
    thumbnailAlt: 'VidyaPath live bilingual school management and student discovery homepage',
    liveUrl: 'https://vidyapath-seven.vercel.app',
    githubUrl: 'https://github.com/sujay646584-suju/vidyapath',
    branch: 'main',
    problemStatement:
      'Traditional school administration in rural and public schools is fragmented across registers and spreadsheets, while student progress is represented almost exclusively by examination marks — leaving sports, arts, science projects, Pratibha Karanji participation, and teacher mentorship unrecorded.',
    objectives: [
      'Unify core school administration (students, teachers, classes 1–10, configurable Beyond the Classroom timetables, low-data study materials, exams, marks, and Midday Meal logs) in a mobile-first bilingual English & Kannada interface.',
      'Implement one-tap subject-wise attendance with database-enforced duplicate session prevention, audit-logged corrections, and non-punitive Attendance Concern Alerts.',
      'Integrate holistic student discovery: 12-domain Interest Explorer, chronological multi-year Student Development Journey, Pratibha Karanji progression (School → Cluster → Taluk → District → State), 30-second Mentor Check-ins, and printable Holistic Progress Cards.',
      'Enforce strict child data privacy with Supabase Auth, 33/33 RLS-protected PostgreSQL tables, parent-child link isolation, private staff-only mentor notes, and minimal-exposure public QR certificate verification.',
      'Separate local demonstration mode from production mode with a secure one-time server-side initial administrator bootstrap (/setup + ADMIN_BOOTSTRAP_TOKEN).',
    ],
    architecture: [
      'Next.js 15 App Router (React 19, TypeScript strict mode, Tailwind CSS) deployed on Vercel with dynamic robots.txt, sitemap.xml, Open Graph sharing image, and PWA manifest.',
      'Supabase PostgreSQL (ap-south-1 Mumbai) with 4 ordered SQL migrations (001–004): 33 normalized tables, UNIQUE attendance-session constraints, private Storage buckets (study-materials, certificates), and complete Row Level Security.',
      'Strict two-mode data layer separating browser-local Demo Mode (for local evaluation/testing) from Production Supabase Mode (disabling demo quick-switch, demo passwords, and fictional data in production).',
      'Server-side /api/admin/bootstrap route protected by timing-safe ADMIN_BOOTSTRAP_TOKEN verification that permanently locks after provisioning the first real school administrator.',
    ],
    methodology: [
      {
        title: 'Subject-wise Attendance & Integrity',
        description:
          'Enforces uniqueness on (class_id, section_id, attendance_date, period_number) and (session_id, student_id), computes percentages strictly over recorded sessions, and logs authorized edits in an audit trail.',
      },
      {
        title: 'Holistic Discovery Beyond Marks',
        description:
          'Connects the 12-domain Interest Explorer, Beyond the Classroom 30-minute enrichment timetables, Pratibha Karanji multi-stage tracking, and 30-second Mentor Check-ins into a printable Holistic Progress Card.',
      },
      {
        title: 'Child Privacy & Database RLS',
        description:
          'Every private table enforces PostgreSQL RLS using SECURITY DEFINER role/link helpers; parents view only officially linked children, staff-only mentor notes stay hidden, and public QR verification exposes only certificate authenticity fields.',
      },
    ],
    findings: [
      { metric: '4 Role Portals', detail: 'Administrator, Teacher & Mentor, Student, and Multi-Child Parent dashboards.' },
      { metric: '33 / 33 Tables RLS', detail: 'All public PostgreSQL tables protected by Row Level Security with 0 critical Security Advisor errors.' },
      { metric: 'EN / ಕನ್ನಡ UI', detail: 'Genuine Unicode Kannada & English bilingual interface with persistent preference.' },
      { metric: '12 Interest Domains', detail: 'Non-ranking Student Interest Explorer linked to chronological multi-year portfolios.' },
      { metric: 'QR Verification', detail: 'Public /verify/[code] endpoint exposing only permitted certificate authenticity metadata.' },
      { metric: 'SATS CSV Ready', detail: 'Authorized offline SATS-compatible CSV export and validated student import tools.' },
    ],
    testing: [
      'Unit & Integration Tests (Vitest): 19 / 19 tests passed covering RBAC, parent-child isolation, duplicate attendance prevention, timetable conflict checks, marks validation, SATS CSV parsing, Indian phone normalization, production-mode isolation, and Kannada translations.',
      'TypeScript & Production Build: tsc --noEmit passed with 0 errors; Next.js 15 production build compiled cleanly across 20 / 20 static and dynamic routes.',
      'Live Production Browser QA (Unauthenticated Visitor): All 12 public routes (/, /about, /academics, /achievements, /activities, /calendar, /contact, /login, /verify, /setup, /robots.txt, /sitemap.xml) returned HTTP 200 with 0 console errors; all 4 private portals (/admin, /teacher, /student, /parent) returned Access Restricted.',
      'Mobile Responsiveness (Live URL): Verified zero horizontal overflow and working mobile navigation drawer at both 360×800 and 390×844 viewports.',
      'Database Security Audit: Supabase Security Advisor verified 33 / 33 public tables have RLS enabled and explicit policies (0 critical errors) and 2 private Storage buckets.',
    ],
    qaBreakdown: [
      {
        category: 'Unit & Integration Tests',
        scope: 'Vitest suite (RBAC, attendance, marks, timetable, CSV, privacy, i18n)',
        result: '19 / 19 passed (0 failed)',
        status: 'PASSED',
      },
      {
        category: 'TypeScript Static Analysis',
        scope: 'Strict compiler check (tsc --noEmit)',
        result: '0 errors',
        status: 'PASSED',
      },
      {
        category: 'Production Build Verification',
        scope: 'Next.js 15 build + ESLint across public, portal, SEO & API routes',
        result: '20 / 20 routes built cleanly',
        status: 'PASSED',
      },
      {
        category: 'Live Public Access & RBAC E2E',
        scope: 'Unauthenticated Chromium checks on https://vidyapath-seven.vercel.app',
        result: '12/12 public routes HTTP 200; 4/4 private portals blocked; 0 console errors',
        status: 'PASSED',
      },
      {
        category: 'Mobile Responsiveness (Live)',
        scope: '360×800 (Android) & 390×844 (iPhone) overflow & nav drawer checks',
        result: 'Zero horizontal overflow on both viewports',
        status: 'PASSED',
      },
      {
        category: 'Database Security & RLS Audit',
        scope: 'Supabase PostgreSQL (ap-south-1) Security Advisor & private buckets',
        result: '33 / 33 public tables RLS-enabled; 0 critical errors',
        status: 'PASSED',
      },
    ],
    limitations: [
      'Initial real school administrator provisioning is intentionally held in a protected setup-pending state until official school administrator credentials are entered via /setup.',
      'Automated SMS/WhatsApp parent dispatch remains disabled until an authorized messaging provider is configured.',
    ],
    futureScope: [
      'Real-time Supabase table synchronization across all school administrative modules once real school data is onboarded.',
      'Library QR checkout, science exhibition showcase gallery, and alumni mentorship modules.',
    ],
    screenshots: [
      {
        src: '/images/projects/vidyapath-home.png',
        alt: 'VidyaPath Live Public Homepage',
        caption: 'Live public homepage at https://vidyapath-seven.vercel.app with bilingual toggle, philosophy banner, and proposed GHPS Attigatta school identity.',
      },
      {
        src: '/images/projects/vidyapath-academics.png',
        alt: 'VidyaPath Academics and Configurable Grades',
        caption: 'Academics page showing configurable grades 1–10, bilingual subjects, and Beyond the Classroom enrichment concept.',
      },
      {
        src: '/images/projects/vidyapath-login.png',
        alt: 'VidyaPath Production Mode Secure Portal Login',
        caption: 'Production Mode Portal Login with Supabase Auth — zero demo credentials or quick-switch buttons exposed.',
      },
      {
        src: '/images/projects/vidyapath-achievements.png',
        alt: 'VidyaPath Ten-Year School Hall of Fame',
        caption: 'Ten-Year School Hall of Fame archive showing clean production empty state until verified by an authorized administrator.',
      },
      {
        src: '/images/projects/vidyapath-verify.png',
        alt: 'VidyaPath Public QR Certificate Verification',
        caption: 'Public QR Certificate Verification endpoint exposing only minimal certificate authenticity metadata.',
      },
      {
        src: '/images/projects/vidyapath-mobile.png',
        alt: 'VidyaPath Mobile Responsive View (390x844)',
        caption: 'Verified mobile-first responsive layout (390×844) with zero horizontal overflow and accessible navigation drawer.',
      },
    ],
  },
];
