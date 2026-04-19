# LEXA Frontend — React Conversion Implementation Plan

Convert the provided HTML + Tailwind CSS UI for the LEXA Cyber Security Direction Engine into a **production-ready React (Vite)** application with full backend integration.

## Background

### Existing Backend (FastAPI)
The backend is located at `c:\Users\User\Downloads\lexa-backend\` and exposes:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `POST` | `/api/v1/analyze` | Analyze threat input (text/url/hash) |
| `GET` | `/api/v1/health` | Health check |

The backend currently has **no auth endpoints** and limited routes. The frontend will be designed to work with the current `/api/v1/analyze` endpoint while stubbing out auth/dashboard/report endpoints for future backend expansion.

### UI Pages Provided
5 static HTML pages: **Login**, **Home**, **Analysis (Analyze Threats)**, **Dashboard**, **Report (Threat Report)**, and **Profile (Account & Support)**.

---

## User Review Required

> [!IMPORTANT]
> **Backend Auth**: Your current FastAPI backend has **no `/api/auth/login` endpoint**. The frontend will include the full auth flow (JWT storage, protected routes, interceptors) but the login will use a **mock/demo mode** that simulates authentication until you add real auth endpoints to the backend.

> [!IMPORTANT]
> **Project Location**: The React app will be created at `C:\Users\User\.gemini\antigravity\scratch\lexa-frontend\`. Confirm if you'd prefer a different location (e.g., alongside the backend).

> [!WARNING]
> **API Base URL**: The frontend will use `VITE_API_URL` environment variable. For local dev, this defaults to `http://localhost:8000/api/v1`. Your backend prefix is `/api/v1`, not `/api` as the original spec suggests — the frontend will align to the real backend.

---

## Proposed Changes

### 1. Project Scaffolding

#### [NEW] Vite + React project at `lexa-frontend/`

- Scaffold with `npx create-vite@latest ./ --template react`
- Install dependencies:
  - `react-router-dom` — routing
  - `axios` — HTTP client
  - `recharts` — charts for dashboard
  - `react-hot-toast` — toast notifications
  - `tailwindcss @tailwindcss/forms` — styling (properly configured, NOT CDN)

---

### 2. Tailwind Configuration

#### [NEW] `tailwind.config.js`

Replicate the exact custom design system from the HTML:
- All 40+ custom color tokens (`primary-container`, `surface-container-lowest`, `on-tertiary-container`, etc.)
- Custom border-radius values
- Inter font family configuration
- Forms plugin enabled

#### [NEW] `src/index.css`

- Tailwind directives (`@tailwind base/components/utilities`)
- Custom utility classes: `.premium-shadow`, `.tonal-shift-bg`, `.glass-panel`, `.glass-nav`
- Material Symbols font import
- Custom scrollbar styles
- Body min-height rule

---

### 3. Reusable Components (`src/components/`)

#### [NEW] `Navbar.jsx`
- Top app bar from all pages
- Active route indicator (bold + underline)
- "Start Analysis" CTA button
- LEXA logo + navigation links
- Uses `react-router-dom` `<Link>` and `useLocation()` for active state

#### [NEW] `Sidebar.jsx`
- Desktop navigation drawer from Dashboard/Profile pages
- Active item highlight
- "LEXA ARCHIVE" title
- Links: Analysis, Dashboard, Reports, Settings

#### [NEW] `Footer.jsx`
- Consistent footer from all pages
- Privacy/Terms/Security/Status links
- Copyright notice

#### [NEW] `MobileNav.jsx`
- Bottom navigation bar (mobile only, `md:hidden`)
- 4 tabs: Scan, Data, Reports, Profile
- Active item with filled icon + background

#### [NEW] `Card.jsx`
- Reusable card wrapper with premium shadow
- Props: `variant` (default/dark/error-accent), `className`, `children`

#### [NEW] `Button.jsx`
- Primary (dark bg), Secondary (outlined), Ghost variants
- Loading spinner state
- `active:scale-95` interaction

#### [NEW] `Input.jsx`
- Styled form input matching the design
- Label with uppercase tracking
- Focus ring animation

#### [NEW] `Loader.jsx`
- Full-screen loading overlay with spinner
- Inline spinner variant

#### [NEW] `Modal.jsx`
- Overlay modal with backdrop blur
- Close button, title, body slots

#### [NEW] `Toast.jsx` (via react-hot-toast)
- Configured at App root level
- Success/error/info variants

---

### 4. Pages (`src/pages/`)

#### [NEW] `Login.jsx`
- Exact conversion of the Login HTML
- Email + password form with controlled inputs
- Form validation (email format, required fields)
- Calls `POST /api/auth/login` (mocked for now)
- Stores JWT in localStorage
- Redirects to `/home` on success
- "Establish Connection" submit button with loading state
- Federated auth buttons (Enterprise/Biometric — visual only)
- Error toast on failure

#### [NEW] `Home.jsx`
- Hero section with animated status indicator
- "Intelligent Threat Detection, Simplified" headline
- CTA "Start Analysis" → navigates to `/analysis`
- "Precision Components" feature grid (bento layout)
- "Architecture of Defense" 3-step how-it-works
- "Trusted By" logos section
- Mock scanning UI overlay on hero image

#### [NEW] `Analysis.jsx`
- Tab switcher: URL / Email / Document (pill-style toggle)
- Dynamic input label based on selected tab
- Input field + "Analyze Now" button
- Calls `POST /api/v1/analyze` with `{ input_type, content }` mapped from tabs
- Loading state during analysis
- On success → redirects to `/report/:id`
- Side panel: "Real-time Heuristics" info card
- Latest report preview section (static demo data shown initially)

#### [NEW] `Dashboard.jsx`
- Layout with `<Sidebar>` on desktop
- 4 summary stat cards (Total Scans, Threats Detected, Safe Results, Risk Trends)
- Weekly threat detection bar chart (using Recharts `<BarChart>`)
- Asset breakdown progress bars
- Recent scan activity table
- Data fetched from backend or shown as demo placeholders

#### [NEW] `Report.jsx` (`/report/:id`)
- Risk score display with circular SVG gauge
- AI narrative analysis section (dark card)
- Primary threat indicators list with severity badges
- Remediation protocol steps (numbered)
- Traffic topology overview image section
- Share/Download PDF buttons
- Data from `GET /api/v1/report/:id` (stubbed initially)

#### [NEW] `Profile.jsx`
- Profile section with avatar, name, email, bio inputs
- Security status dark card
- API key management section (masked key, copy/reveal)
- Notification toggles (Critical Alerts, System Reports)
- Support & Contact section with contact cards + message form
- Operational history table

---

### 5. Services & Utils

#### [NEW] `src/services/api.js`
- Axios instance with `baseURL = import.meta.env.VITE_API_URL`
- Request interceptor: attach `Authorization: Bearer <token>` from localStorage
- Response interceptor: on 401 → clear token → redirect to `/login`
- Exported API methods:
  - `login(email, password)`
  - `analyze(input_type, content)`
  - `getReport(id)`
  - `getDashboardStats()`
  - `getDashboardHistory()`

#### [NEW] `src/context/AuthContext.jsx`
- React Context for auth state
- `user`, `token`, `isAuthenticated`
- `login()`, `logout()` methods
- Reads token from localStorage on mount
- `AuthProvider` wraps the app

#### [NEW] `src/hooks/useAuth.js`
- Custom hook wrapping `useContext(AuthContext)`

#### [NEW] `src/utils/helpers.js`
- `formatDate(dateString)` — consistent date formatting
- `getRiskColor(score)` — map score to Tailwind color class
- `getRiskLabel(score)` — map score to text label
- `truncateText(text, maxLen)` — text truncation util

---

### 6. Routing (`src/App.jsx`)

#### [NEW] `App.jsx`

```
/login         → <Login />
/home          → <Home />         (protected)
/analysis      → <Analysis />     (protected)
/dashboard     → <Dashboard />    (protected)
/report/:id    → <Report />       (protected)
/profile       → <Profile />      (protected)
/              → redirect to /home
```

- `<ProtectedRoute>` component wraps auth-required pages
- Checks `isAuthenticated` from `useAuth()`
- Redirects to `/login` if no token

---

### 7. Environment & Config

#### [NEW] `.env`
```
VITE_API_URL=http://localhost:8000/api/v1
```

#### [NEW] `.env.example`
```
VITE_API_URL=http://localhost:8000/api/v1
```

---

## File Tree Summary

```
lexa-frontend/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env
├── .env.example
├── public/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── components/
    │   ├── Navbar.jsx
    │   ├── Sidebar.jsx
    │   ├── Footer.jsx
    │   ├── MobileNav.jsx
    │   ├── Card.jsx
    │   ├── Button.jsx
    │   ├── Input.jsx
    │   ├── Loader.jsx
    │   ├── Modal.jsx
    │   └── ProtectedRoute.jsx
    ├── pages/
    │   ├── Login.jsx
    │   ├── Home.jsx
    │   ├── Analysis.jsx
    │   ├── Dashboard.jsx
    │   ├── Report.jsx
    │   └── Profile.jsx
    ├── services/
    │   └── api.js
    ├── hooks/
    │   └── useAuth.js
    ├── context/
    │   └── AuthContext.jsx
    └── utils/
        └── helpers.js
```

**Total: ~20 new files**

---

## Open Questions

> [!IMPORTANT]
> **Demo Mode vs Real Auth:** Since the backend lacks auth endpoints, should the login accept any credentials in demo mode, or should I hardcode a specific demo account (e.g., `admin@lexa.com` / `lexa2024`)?

> [!IMPORTANT]
> **Project Location Preference:** Should the frontend live at:
> - `C:\Users\User\.gemini\antigravity\scratch\lexa-frontend\` (current plan)
> - `C:\Users\User\Downloads\lexa-frontend\` (next to backend)
> - `C:\Users\User\Downloads\lexa-backend\frontend\` (inside backend repo)

---

## Verification Plan

### Automated Tests
1. `npm install` — verify clean dependency install
2. `npm run dev` — verify dev server starts without errors
3. Browser test: navigate through all 6 routes and verify UI renders correctly
4. Browser test: verify login flow → redirect to home → navigate to analysis
5. Verify Tailwind config produces correct custom colors on rendered elements

### Manual Verification
- Visual comparison of React output vs original HTML files
- Responsive design check at mobile and desktop breakpoints
- API integration test with the running backend (`POST /api/v1/analyze`)
