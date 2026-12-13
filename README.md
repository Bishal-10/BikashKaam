# BikashKaam (विकासकाम) — Job & Hiring Marketplace Frontend

BikashKaam is a complete, responsive, frontend-only React.js recruitment and household hiring marketplace built with Vite, Tailwind CSS, React Router, React Hook Form, Zod, Framer Motion, Lucide React, and React Hot Toast.

> **Important Demo Notice:** This project is strictly a **frontend demonstration**. All job listings, companies, candidates, statistics, applications, and authentication flows use fictional sample data and local React state (`localStorage` is used only for harmless demo preferences like country, language, saved job IDs, and demo submissions). No real backend, database, file upload, or authorization exists.

---

## Key Features

- **Bilingual Nepali & English Brand Identity:** Original Himalayan-inspired SVG branding (`src/assets/branding/`), Plus Jakarta Sans + Noto Sans Devanagari typography, and deep navy (`#102B57`) & crimson (`#E0113F`) visual hierarchy.
- **Sticky Two-Row Header:** Compact logo, native Country & Currency selector (Nepal `NPR`, Canada `CAD`, US `USD`, UK `GBP`, Australia `AUD`), EN/नेपाली toggle, desktop tab bar, and accessible mobile drawer menu.
- **Homepage Marketplace Experience:** Centered hero logo, dual-color headline, 3 interactive role cards (Job Seeker, Employer, Management Demo), trust badges, elevated 4-part Job Search Bar, animated statistics cards, 5-step How BikashKaam Works, Latest Published Jobs, all 18 Popular Categories with dynamic counts, and 12 Household Services.
- **Find Jobs (`/jobs`) & Job Details (`/jobs/:id`):** 25%/75% desktop filter sidebar (mobile slide-in drawer), 44+ fictional jobs across Nepal and diaspora cities, sorting, grid/list toggle, pagination, bookmarking, and a validated Demo Application Modal.
- **Role Dashboards & Multi-Step Posting:**
  - Job Seeker Dashboard (`/seeker/dashboard`) with editable profile, application statuses, saved jobs, interviews, and notifications.
  - Employer Dashboard (`/employer/dashboard`) with job table (view/edit/close/delete), candidate cards, shortlisting, and interview scheduling.
  - 5-Step Post a Job Wizard (`/post-job`) with validation, draft saving, and preview.
  - Visual Management Demo Dashboard (`/admin/dashboard`) with simulated approve/reject moderation that updates public listings live.
- **Informational Pages:** `/about`, `/events`, `/advertise`, `/help`, `/contact`, `/faq`, `/privacy-policy`, `/terms`, `/cookie-policy`, and `/anti-scam`.

---

## Local Setup

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## Future Backend Integration Guide

The codebase isolates filtering and state actions so a real REST or GraphQL API can be wired in without rebuilding UI components:

1. **API Service Layer (`src/services/marketplaceService.js`):** Replace synchronous filtering/mock mutations with `fetch` or `axios` calls to your backend endpoints (`/api/jobs`, `/api/applications`, `/api/auth`).
2. **Global State (`src/context/AppContext.jsx`):** Swap initial mock arrays (`src/data/*`) for async queries (e.g., TanStack Query or `useEffect` loaders) and token-based session state.
3. **Authentication (`src/pages/auth/*`):** Connect login/register forms to secure HTTP-only cookie or OAuth endpoints, and enforce server-side RBAC on `/seeker/*`, `/employer/*`, and `/admin/*` routes.
4. **File Uploads & Legal Policies:** Integrate presigned cloud storage for resumes/logos and replace draft policy text in `src/pages/public/PolicyPage.jsx` with counsel-reviewed legal documents.
