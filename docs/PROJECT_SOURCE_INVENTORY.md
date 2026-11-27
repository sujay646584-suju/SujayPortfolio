# Project Source Inventory — Sujay B

> **Discovery Method & Environment Constraints:**
> - File-level inspection was performed using `read_file` on known paths.
> - Automated directory enumeration (`run_command` / PowerShell) is unavailable in this environment (`powershell` executable not found in `%PATH%`), and no directory-listing tool (`list_dir`) is available.
> - Directories that exist (`C:\Users\sujay\Desktop`, `C:\Users\sujay\Documents`, `C:\Users\sujay\OneDrive\Desktop`) **could not be enumerated** and are **not** assumed to be empty.

---

## Directory Accessibility Summary

| Path | Accessibility | Notes |
| :--- | :--- | :--- |
| `c:\Users\sujay\OneDrive\Desktop\Portfolio` | Accessible (Workspace) | Contains `docs/` created in Phase 0; top-level `README.md`, `package.json`, `index.html`, `resume.pdf` not present. |
| `C:\Users\sujay\MajorProject\Major_Project` | **Accessible & Inspected** | Verified `README.md`, `.git/HEAD`, `.git/config`, `frontend/package.json`, `backend/requirements.txt`, `docker-compose.yml`. |
| `C:\NEW DIVYASEVA` | **Not Accessible / Not Found** | `read_file` probes for directory, `README.md`, `.git/HEAD`, `requirements.txt`, and `manage.py` returned `file does not exist`. |
| `C:\Users\sujay\Desktop` | Exists — **Cannot Enumerate** | Confirmed directory exists; cannot list contents without shell/listing tool. |
| `C:\Users\sujay\Documents` | Exists — **Cannot Enumerate** | Confirmed directory exists; cannot list contents without shell/listing tool. |
| `C:\Users\sujay\OneDrive\Desktop` | Exists — **Cannot Enumerate** | Confirmed directory exists; cannot list contents without shell/listing tool. |

---

## Per-Project Source Inventory

### 1. Machine Learning-Based Urban Heat Hotspot Detection
- **Actual Directory:** `C:\Users\sujay\MajorProject\Major_Project` *(Verified)*
- **README Availability:** Yes — `README.md` (163 lines, verified)
- **Source Code Availability:** Yes — `backend/requirements.txt`, `frontend/package.json`, `docker-compose.yml` verified; `README.md` documents `backend/app/main.py`, `backend/tests/test_api.py`, `models/random_forest_final_step10_8.joblib`
- **Technology Verification:**
  - **Verified from `backend/requirements.txt`:** Python, FastAPI, Uvicorn, Pydantic, Rasterio, PyProj, NumPy, Pandas, Joblib, Matplotlib, Pillow, HTTPX, Pytest
  - **Verified from `frontend/package.json`:** React 18 (`^18.3.1`), TypeScript (`^5.7.3`), Vite (`^6.1.0`), Tailwind CSS (`^3.4.17`), Leaflet (`^1.9.4`), React-Leaflet (`^4.2.1`), React Router DOM (`^7.18.4`), Framer Motion, Zustand, Lucide React
  - **Verified from `docker-compose.yml` & `README.md`:** Docker / Docker Compose, Google Earth Engine (Landsat 8/9, 30m resolution, April 1 – May 27, 2023), Random Forest (`n_estimators=100`, `max_depth=5`, predictors: NDVI & NDBI; LST excluded from features)
- **Screenshots Availability:** Unverified (directory listing unavailable)
- **Git Repository:** `https://github.com/sujay646584-suju/mysuru-urban-heat-intelligence.git` *(Verified in `.git/config`)*
- **Current Branch:** `sujay/mysuru-area-analysis` *(Verified in `.git/HEAD`)*
- **Project Status:** **Implementation and GitHub publication completed; live deployment not verified.**
- **Missing Information:**
  - Live deployment URL (if hosted publicly)
  - Project screenshots / UI captures for portfolio cards

---

### 2. DivyaSeva
- **Actual Directory:** `C:\NEW DIVYASEVA` *(User-provided; `read_file` returned `file does not exist` — could not be inspected)*
- **README Availability:** Unverified (not accessible at probed path)
- **Source Code Availability:** Unverified (not accessible at probed path)
- **Technology Verification:**
  - **User-Provided (Pending Code Inspection):** Python, Django, PostgreSQL, Razorpay, Meta WhatsApp Cloud API, Git and GitHub
- **Screenshots Availability:** Unverified
- **Git Repository:** `[PLACEHOLDER: Confirm GitHub repository URL]`
- **Current Branch:** `[PLACEHOLDER: Confirm active Git branch]`
- **Project Status:** **IN PROGRESS** *(User-provided: Phases 1–8 completed; Phases 9–10 remaining)*
- **Missing Information:**
  - Access or verified path to `C:\NEW DIVYASEVA` for code inspection
  - Confirmation of GitHub repository URL and branch
  - Screenshots of booking/admin/payment flows
  - Exact scope of remaining Phases 9–10

---

### 3. MysuruSOS
- **Actual Directory:** `[PLACEHOLDER: Local directory path not yet provided/inspected]`
- **README Availability:** Unverified
- **Source Code Availability:** Unverified
- **Technology Verification:**
  - **User-Provided (Pending Code Inspection):** Java, Android XML, Firebase Authentication, Firebase Firestore, Firebase Cloud Messaging, OpenStreetMap, `LocationManager`, `FusedLocationProviderClient`
- **Screenshots Availability:** Unverified
- **Git Repository:** `[PLACEHOLDER: GitHub URL]`
- **Current Branch:** `[PLACEHOLDER: Git branch]`
- **Project Status:** **PENDING VERIFICATION**
- **Missing Information:** Local source path, GitHub repo, completion status, APK/demo video, screenshots.

---

### 4. SH's ನಾಟಿ ರುಚಿ (SH's Nati Ruchi)
- **Actual Directory:** `[PLACEHOLDER: Local directory path not yet provided/inspected]`
- **README Availability:** Unverified
- **Source Code Availability:** Unverified
- **Technology Verification:**
  - **User-Provided (Pending Code Inspection):** Python, Django, HTML, CSS, Bootstrap, JavaScript, SQLite/PostgreSQL, Git
- **Screenshots Availability:** Unverified
- **Git Repository:** `[PLACEHOLDER: GitHub URL]`
- **Current Branch:** `[PLACEHOLDER: Git branch]`
- **Project Status:** **PENDING VERIFICATION**
- **Missing Information:** Local source path, GitHub repo, completion status, details of AI recommendation engine & WhatsApp integration, screenshots.

---

### 5. Online College Voting System
- **Actual Directory:** `[PLACEHOLDER: Local directory path not yet provided/inspected]`
- **README Availability:** Unverified
- **Source Code Availability:** Unverified
- **Technology Verification:**
  - **User-Provided (Pending Code Inspection):** Java, JSP, Servlets, JDBC, MySQL, Apache Tomcat
- **Screenshots Availability:** Unverified
- **Git Repository:** `[PLACEHOLDER: GitHub URL]`
- **Current Branch:** `[PLACEHOLDER: Git branch]`
- **Project Status:** **PENDING VERIFICATION**
- **Missing Information:** Local source path, GitHub repo, feature list, completion status, screenshots.

---

### 6. AI Vault
- **Actual Directory:** `[PLACEHOLDER: Local directory path not yet provided/inspected]`
- **README Availability:** Unverified
- **Source Code Availability:** Unverified
- **Technology Verification:** Unverified *(Do not assign technologies until source code is inspected)*
- **Screenshots Availability:** Unverified
- **Git Repository:** `[PLACEHOLDER: GitHub URL]`
- **Current Branch:** `[PLACEHOLDER: Git branch]`
- **Project Status:** **PENDING VERIFICATION**
- **Missing Information:** Local source path, GitHub repo, README, supported AI modalities, tech stack, completion status, screenshots.

---

### 7. Sales Dashboard Analysis
- **Actual Directory:** `[PLACEHOLDER: Local directory path not yet provided/inspected]`
- **README Availability:** Unverified
- **Source Code Availability:** Unverified (`.pbix`, `.xlsx`, `.ipynb`, or scripts not yet inspected)
- **Technology Verification:** Unverified *(Verify Power BI / Excel / Python usage from actual files)*
- **Screenshots Availability:** Unverified
- **Git Repository:** `[PLACEHOLDER: GitHub URL if applicable]`
- **Current Branch:** `[PLACEHOLDER: Git branch if applicable]`
- **Project Status:** **PENDING VERIFICATION**
- **Missing Information:** Actual dashboard/dataset files, tools used, KPIs, analysis findings, exported screenshots.

---

### 8. ReportMaker
- **Actual Directory:** `[PLACEHOLDER: Local directory path not yet provided/inspected]`
- **README Availability:** Unverified
- **Source Code Availability:** Unverified
- **Technology Verification:** Unverified *(Inspect source code before listing technologies)*
- **Screenshots Availability:** Unverified
- **Git Repository:** `[PLACEHOLDER: GitHub URL]`
- **Current Branch:** `[PLACEHOLDER: Git branch]`
- **Project Status:** **PENDING VERIFICATION**
- **Missing Information:** Local source path, GitHub repo, current implementation status (e.g., prototype, completed, or proposed), tech stack, screenshots. *(Note: Distinct from AI Vault; intended to inspect academic project folders, understand structure, identify execution requirements, suggest/run authorized tests in a controlled environment, and generate technical reports.)*
