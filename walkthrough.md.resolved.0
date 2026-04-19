# LEXA Frontend — Build Walkthrough

## Summary

Converted the complete LEXA Cyber Security Direction Engine UI from 5 static HTML + Tailwind CSS pages into a **production-ready React (Vite)** application with 20+ source files, full routing, authentication, and backend API integration.

**Project Location**: `C:\Users\User\.gemini\antigravity\scratch\Lexa-frontend\`

---

## Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 19.x | UI framework |
| Vite | 8.x | Build tool |
| Tailwind CSS | 4.x | Styling (configured via `@theme`, NOT CDN) |
| React Router DOM | 7.x | Client-side routing |
| Axios | Latest | HTTP client with JWT interceptors |
| Recharts | Latest | Dashboard charts |
| React Hot Toast | Latest | Toast notifications |
| @tailwindcss/forms | Latest | Form styling plugin |

---

## Pages Built & Verified

### Login Page (`/login`)
![Login Page](C:/Users/User/.gemini/antigravity/brain/22922f98-8cad-436d-8956-a82ff5a77497/artifacts/login_page.png)

### Home Page (`/home`)
![Home Page](C:/Users/User/.gemini/antigravity/brain/22922f98-8cad-436d-8956-a82ff5a77497/artifacts/home_page.png)

### Analysis Page (`/analysis`)
![Analysis Page](C:/Users/User/.gemini/antigravity/brain/22922f98-8cad-436d-8956-a82ff5a77497/artifacts/analysis_page.png)

### Dashboard Page (`/dashboard`)
![Dashboard Page](C:/Users/User/.gemini/antigravity/brain/22922f98-8cad-436d-8956-a82ff5a77497/artifacts/dashboard_page.png)

### Profile Page (`/profile`)
![Profile Page](C:/Users/User/.gemini/antigravity/brain/22922f98-8cad-436d-8956-a82ff5a77497/artifacts/profile_page.png)

---

## Architecture

```
Lexa-frontend/
├── index.html              # Root HTML with Google Fonts + Material Symbols
├── vite.config.js          # Vite + React + Tailwind v4 plugins
├── .env                    # VITE_API_URL=http://localhost:8000/api/v1
├── src/
│   ├── main.jsx            # Entry: BrowserRouter + AuthProvider + Toaster
│   ├── App.jsx             # Routes with ProtectedRoute wrappers
│   ├── index.css           # Tailwind @theme with 40+ custom color tokens
│   ├── components/
│   │   ├── Navbar.jsx      # 3 variants: login, home, default
│   │   ├── Sidebar.jsx     # Desktop navigation drawer
│   │   ├── Footer.jsx      # Consistent footer
│   │   ├── MobileNav.jsx   # Mobile bottom tab bar
│   │   ├── Card.jsx        # Variant card wrapper
│   │   ├── Button.jsx      # Primary/secondary/ghost/danger variants
│   │   ├── Input.jsx       # Themed input with error state
│   │   ├── Loader.jsx      # Spinner (inline + fullscreen)
│   │   ├── Modal.jsx       # Overlay modal
│   │   └── ProtectedRoute.jsx  # Auth guard
│   ├── pages/
│   │   ├── Login.jsx       # Auth form + validation + demo login
│   │   ├── Home.jsx        # Hero + features + how-it-works
│   │   ├── Analysis.jsx    # Tab input panel + API integration
│   │   ├── Dashboard.jsx   # Stats + Recharts + table
│   │   ├── Report.jsx      # Risk score + AI analysis + threats
│   │   └── Profile.jsx     # Settings + support + history
│   ├── services/
│   │   └── api.js          # Axios + JWT interceptors
│   ├── hooks/
│   │   └── useAuth.js      # Auth context hook
│   ├── context/
│   │   └── AuthContext.jsx  # Auth state management
│   └── utils/
│       └── helpers.js      # Date, risk, text utilities
```

---

## Key Design Decisions

### Authentication (Demo Mode)
The backend currently has no `/api/auth/login` endpoint. The frontend uses a **demo login** that accepts any valid email + password (min 4 chars), generates a mock JWT token, and stores it in `localStorage`. When you add real auth to the backend, just update `AuthContext.jsx` to call the actual API.

### Backend Integration
- **Analysis page** calls `POST /api/v1/analyze` with `{ input_type, content }` — matching your existing route
- On API failure, it falls back to generating a **demo report** stored in `sessionStorage`
- The report page reads from `sessionStorage` first, then tries the API
- Dashboard uses demo data until you add `/dashboard/stats` and `/dashboard/history` endpoints

### Tailwind v4
Used Tailwind v4's CSS-based `@theme` configuration instead of `tailwind.config.js`. All 40+ custom color tokens from the original HTML are defined as CSS custom properties, producing identical utility classes like `bg-primary-container`, `text-on-surface-variant`, etc.

---

## How to Run

```bash
cd Lexa-frontend
npm install
npm run dev
```

Dev server starts at `http://localhost:5173/`

To connect to your backend, ensure it's running at `http://localhost:8000` or update `.env`:

```
VITE_API_URL=http://your-backend-url/api/v1
```

---

## Verification Results

| Check | Status |
|-------|--------|
| `npm install` | ✅ 0 vulnerabilities |
| `npm run dev` | ✅ Server starts in ~444ms |
| Login page renders | ✅ Exact match |
| Login flow works | ✅ Redirects to /home |
| Home page renders | ✅ Hero + features + steps |
| Analysis page renders | ✅ Tabs + input + report preview |
| Dashboard page renders | ✅ Stats + chart + table |
| Profile page renders | ✅ Forms + toggles + history |
| Protected routes | ✅ Redirect to /login without auth |
| Toast notifications | ✅ Success/error toasts work |
