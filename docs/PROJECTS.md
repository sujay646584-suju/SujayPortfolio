# Project Portfolio Inventory — Sujay B

> **Accuracy & Verification Policy:**
> - **Verified Facts** come directly from inspected files (`README.md`, `package.json`, `requirements.txt`, `.git/`, `docker-compose.yml`).
> - **User-Provided Facts** come from Sujay B's prompts and remain marked until local source code is inspected.
> - **Pending Verification** projects are never marked as completed or assigned unverified features/stacks.

---

## Summary Matrix

| # | Project Name | Domain | Status | GitHub / Source |
| :-: | :--- | :--- | :--- | :--- |
| 1 | **Urban Heat Hotspot Detection** | Geospatial ML / Full-Stack | **Implementation & GitHub publication completed; live deployment not verified** | [GitHub](https://github.com/sujay646584-suju/mysuru-urban-heat-intelligence) / Local Verified |
| 2 | **DivyaSeva** | Full-Stack Web / Payments | **IN PROGRESS** (Phases 1–8 done; 9–10 remaining) | `C:\NEW DIVYASEVA` *(Not accessible for inspection)* |
| 3 | **MysuruSOS** | Android / Emergency Response | **PENDING VERIFICATION** | `[PLACEHOLDER]` |
| 4 | **SH's ನಾಟಿ ರುಚಿ** | Full-Stack Web / Cloud Kitchen | **PENDING VERIFICATION** | `[PLACEHOLDER]` |
| 5 | **Online College Voting System** | Java Web Application | **PENDING VERIFICATION** | `[PLACEHOLDER]` |
| 6 | **AI Vault** | Multimodal AI System | **PENDING VERIFICATION** | `[PLACEHOLDER]` |
| 7 | **Sales Dashboard Analysis** | Data Analytics & BI | **PENDING VERIFICATION** | `[PLACEHOLDER]` |
| 8 | **ReportMaker** | Project Analysis & Reporting Tool | **PENDING VERIFICATION** | `[PLACEHOLDER]` |

---

## Section A: Implementation & GitHub Published (Live Deployment Not Verified)

### 1. Machine Learning-Based Urban Heat Hotspot Detection
- **Status:** **Implementation and GitHub publication completed; live deployment not verified.**
- **Verified Local Source:** `C:\Users\sujay\MajorProject\Major_Project`
- **Verified GitHub Repository:** `https://github.com/sujay646584-suju/mysuru-urban-heat-intelligence`
- **Verified Active Branch:** `sujay/mysuru-area-analysis`
- **Overview *(Verified from `README.md`)*:** Geospatial machine learning system identifying urban heat hotspots in Mysuru, Karnataka, India.
- **Verified Technical Specifications:**
  - **Satellite Data:** Landsat 8/9 Collection 2 Level-2 imagery via Google Earth Engine workflow (8 pre-monsoon acquisitions).
  - **Spatial Resolution:** 30 m (UTM Zone 43N / EPSG:32643).
  - **Temporal Window:** April 1 – May 27, 2023.
  - **Indices & Metrics:** Land Surface Temperature (LST), NDVI, NDBI.
  - **ML Model:** Random Forest Classifier (`n_estimators=100`, `max_depth=5`, Gini criterion); predictors: `NDVI` and `NDBI` only (**LST 100% excluded from model features**).
  - **Verified Test Metrics (195-sample spatially isolated test set, from `README.md`):** Accuracy 86.67%, F1-Score 86.60%, ROC-AUC 93.37%, PR-AUC 93.67%.
- **Verified Tech Stack:**
  - **Backend (`backend/requirements.txt`):** Python, FastAPI, Uvicorn, Pydantic, Rasterio, PyProj, NumPy, Pandas, Joblib, Matplotlib, Pillow, Pytest.
  - **Frontend (`frontend/package.json`):** React 18, TypeScript, Vite, Tailwind CSS, Leaflet, React-Leaflet, React Router DOM, Framer Motion, Zustand.
  - **Deployment Config (`docker-compose.yml`):** Docker / Docker Compose.
- **Missing / Placeholders:**
  - Live deployment URL: `[PLACEHOLDER: Not verified / Local & Docker verified]`
  - Screenshots: `[PLACEHOLDER: Capture Leaflet map & dashboard views]`

---

## Section B: In-Progress Projects

### 2. DivyaSeva
- **Status:** **IN PROGRESS** *(User-Provided: Phases 1–8 completed; Phases 9–10 remaining)*
- **Local Source Path:** `C:\NEW DIVYASEVA` *(Note: Could not be accessed/verified during Phase 0; code inspection pending)*
- **Overview *(User-Provided)*:** Religious puja booking and devotee registration platform with online payments and messaging integration.
- **Business Features *(User-Provided)*:**
  - Individual Puja booking: ₹551
  - Family Puja booking: ₹951 (up to 4 members)
  - Optional Prasada: ₹150
  - Devotee registration, payment status tracking, booking identification, administrative management
- **Tech Stack *(User-Provided — Pending Code Inspection)*:**
  - Python, Django, PostgreSQL, Razorpay, Meta WhatsApp Cloud API, Git and GitHub
- **Missing / Placeholders:**
  - GitHub repository URL & branch: `[PLACEHOLDER: Confirm repo URL]`
  - Screenshots & remaining Phase 9–10 scope: `[PLACEHOLDER: Verify after local source access]`

---

## Section C: Pending Verification Projects

> Statuses, features, and technologies below are **PENDING VERIFICATION** until source code, READMEs, or project artifacts are inspected.

### 3. MysuruSOS
- **Status:** **PENDING VERIFICATION**
- **User-Provided Overview:** Emergency response Android application connecting users with emergency services.
- **User-Provided Features:** SOS activation, location sharing, emergency alert logging, SMS fallback when call is not answered.
- **User-Provided Stack:** Java, Android XML, Firebase Authentication, Firebase Firestore, Firebase Cloud Messaging, OpenStreetMap, `LocationManager`, `FusedLocationProviderClient`.
- **Placeholders:** `[PLACEHOLDER: Local path, GitHub URL, completion status, screenshots]`

### 4. SH's ನಾಟಿ ರುಚಿ (SH's Nati Ruchi)
- **Status:** **PENDING VERIFICATION**
- **User-Provided Overview:** AI-powered cloud kitchen and online food ordering platform.
- **User-Provided Features:** Food menu, shopping cart, online ordering, order tracking, admin dashboard, WhatsApp integration, AI-powered food recommendations.
- **User-Provided Stack:** Python, Django, HTML, CSS, Bootstrap, JavaScript, SQLite/PostgreSQL, Git.
- **Placeholders:** `[PLACEHOLDER: Local path, GitHub URL, completion status, screenshots]`

### 5. Online College Voting System
- **Status:** **PENDING VERIFICATION**
- **User-Provided Stack:** Java, JSP, Servlets, JDBC, MySQL, Apache Tomcat.
- **Placeholders:** `[PLACEHOLDER: Local path, GitHub URL, verified feature list, completion status, screenshots]`

### 6. AI Vault
- **Status:** **PENDING VERIFICATION**
- **User-Provided Overview:** Multimodal AI system. *(Distinct from ReportMaker.)*
- **Placeholders:** `[PLACEHOLDER: Inspect source code & README before describing features, modalities, or tech stack]`

### 7. Sales Dashboard Analysis
- **Status:** **PENDING VERIFICATION**
- **User-Provided Overview:** Data analytics and dashboard project.
- **Placeholders:** `[PLACEHOLDER: Verify actual tools (Power BI/Excel/Python), dataset, KPIs, and visualizations]`

### 8. ReportMaker
- **Status:** **PENDING VERIFICATION**
- **User-Provided Intended Purpose:** Inspect academic project folders, understand project structure, identify execution requirements, suggest test cases, execute authorized tests in a controlled environment, and generate technical reports. *(Distinct from AI Vault.)*
- **Placeholders:** `[PLACEHOLDER: Locate source code, determine actual implementation status, verify tech stack & architecture]`
