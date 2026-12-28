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
];
