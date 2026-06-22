# PersonaLEARN Frontend — Project Documentation

---

## Frontend Progress Tracker

> Check off each activity as you complete it. Grouped by milestone in delivery order.

> **Status as of 2026-06-11 — M6 + M7 complete; all role dashboards now built.**
> - **M1 (UI Planning)** — done in code: routing for all roles + dashboard shell in place. Wireframes still outstanding as a separate design artefact.
> - **M2 (Auth Screens)** — complete. Role selector added to Signup with 5 roles (Student / Teacher / Parent / Admin / Creator).
> - **M3 (Onboarding)** — complete. 5-step wizard with animated stepper, role-aware step 5, back/next nav. Verify-email now routes here.
> - **M4 (Student Dashboard)** — scaffolded. All 8 screens + 4 reusables wired with mock data. Polish pending.
> - **M5 (Teacher Dashboard)** — scaffolded. All 7 screens + 3 reusables wired with mock data. Polish pending.
> - **M6 (Parent Dashboard)** — **DONE.** Children overview + child progress detail (charts), course visibility, and notifications/reports.
> - **M7 (School Admin)** — **DONE.** Admin overview (classes + teachers tables), school onboarding, plus shared Notification centre + Settings/profile, a router error boundary, and a top-nav user menu.
> - **Data seam (2026-06-10)** — `lib/api/` sits between the UI and data. Screens read through hooks (`useChildren`, `useClasses`, …); mock fixtures are referenced in exactly one file. Flipping to the real backend is a per-endpoint body swap, not a screen rewrite. See **Data layer** below.
>
> Next: M8 auth integration once the backend is live. M8–M11 (integration) remain blocked on the API. Remaining UI polish: migrate pre-seam student/teacher screens onto hooks; responsive/a11y pass (M12).

### Milestone 1 — UI Planning & Setup `Due: Apr 10`
- [x] Design system defined — colours, typography scale, spacing
- [x] shadcn/ui component library set up
- [x] Routing architecture planned for all 4 roles (Student, Teacher, Parent, School Admin)
- [ ] Wireframes created for every screen *(design deliverable; code-level structure is in place via dashboard layouts)*

---

### Milestone 2 — Auth Screens `Due: May 5`
- [x] Login screen (`Login.tsx`)
- [x] Registration / Signup screen (`Signup.tsx`)
- [x] Role selector on Registration screen (Student / Teacher / Parent / School Admin / Creator)
- [x] Forgot Password screen
- [x] Email Verification screen
- [x] Zod + React Hook Form validation on all auth screens
- [x] Loading states, error banners, field-level validation messages on all auth screens

---

### Milestone 3 — Onboarding & Preferences Screens `Due: May 9`
- [x] Step 1 — Welcome screen
- [x] Step 2 — Learning style selector (Visual / Auditory / Reading / Kinaesthetic)
- [x] Step 3 — Pace preference (Slow / Medium / Fast)
- [x] Step 4 — Media preference (Video / Text / Quiz-first)
- [x] Step 5 — Role-specific setup screen
- [x] Animated progress stepper component
- [x] Back / Next navigation between steps

---

### Milestone 4 — Student Dashboard Screens `Due: May 18`
- [x] Home / Overview screen (enrolled courses, progress summary cards)
- [x] Course Catalogue screen (grid/list toggle, search, filter by subject)
- [x] Course Detail screen (module list with locked/unlocked states, enrol CTA)
- [x] Module Viewer screen (avatar video player, transcript toggle, prev/next nav)
- [x] Quiz screen (question cards, multiple choice, timer, answer highlight)
- [x] Quiz Results & AI Feedback screen (score, wrong answer explanations, retry)
- [x] Progress & Achievements screen (completion %, badges, streak)
- [x] Chatbot Widget UI (text chat + voice toggle, message bubbles) — now a **floating in-course assistant** (see Feature: In-course Assistant), not a standalone page
- [x] Reusable: video player component
- [x] Reusable: quiz card component
- [x] Reusable: progress bar component
- [x] Reusable: chatbot bubble component

---

### Milestone 5 — Teacher Dashboard Screens `Due: May 24`
- [x] Teacher home screen (class overview stats, recent student activity feed)
- [x] Curriculum upload screen (drag-and-drop uploader, subject/grade tagging, progress bar)
- [x] AI script review screen (micro-script cards with approve/edit/regenerate, diff view)
- [x] Module management screen (drag-and-drop reorder, publish/unpublish toggle, preview)
- [x] Avatar selection screen (prebuilt grid picker + custom avatar file upload)
- [x] Class management screen (student roster table, assign/remove courses, bulk actions)
- [x] Teacher analytics screen (per-student progress table, quiz score charts, completion rates)
- [x] Reusable: file uploader component
- [x] Reusable: script review card component
- [x] Reusable: analytics chart component

---

### Milestone 6 — Parent Dashboard Screens `Due: May 27`
- [x] Parent home screen (children overview cards with progress snapshot)
- [x] Child progress detail screen (modules completed, quiz scores timeline, time-on-platform)
- [x] Course visibility screen (courses assigned to child, module status)
- [x] Notification / report screen (weekly progress digest cards, alert banners) — uses shared `NotificationCenter`

---

### Milestone 7 — School Admin & Shared Screens `Due: May 31`
- [x] School admin home screen (all classes and teachers overview table)
- [x] School onboarding screen (institution name, logo upload, subscription plan)
- [x] Notification centre (shared across all roles, mark-as-read, filter by type)
- [x] Settings & profile screen (avatar upload, display name, password change, notification prefs)
- [x] 404 / error boundary screens — `ErrorBoundary` wired as the router `ErrorBoundary` (catches 404s + render errors); marketing `*` still uses `NotFound`
- [x] Global navigation components: collapsible sidebar per role (existing shell) + top nav with user menu dropdown *(breadcrumbs deferred — not needed at current nav depth)*

---

### Milestone 8 — Auth & Onboarding Integration `Due: Jun 4`
- [ ] Wire Login to auth endpoints (JWT access + refresh tokens, secure cookie handling)
- [ ] Wire Register to auth endpoints
- [ ] Wire Forgot Password + Email Verification to auth endpoints
- [ ] Connect onboarding wizard to learning preferences API
- [ ] Role-based redirect on login (Student → student dashboard, Teacher → teacher dashboard, etc.)
- [ ] Token refresh interceptor + logout flow

---

### Milestone 9 — Student Flow Integration `Due: Jun 9`
- [ ] Course catalogue + detail wired to courses API (pagination, search/filter)
- [ ] Module viewer wired to video/script streaming endpoints (signed S3 URLs)
- [ ] Quiz screen wired to AI quiz generation + submission endpoints
- [ ] AI feedback screen wired to explanation API
- [ ] Chatbot widget wired to chatbot API (text streaming + voice)
- [ ] Progress screen wired to progress tracking endpoints (live data, badge unlock logic)

---

### Milestone 10 — Teacher Flow Integration `Due: Jun 12`
- [ ] Curriculum upload wired to S3 + curriculum parsing endpoint
- [ ] AI script review wired to script generation API (approve/edit/regenerate)
- [ ] Module management wired to publish/unpublish + reorder endpoints
- [ ] Avatar selection wired to avatar API + S3 custom upload
- [ ] Class management wired to roster + course-assignment endpoints

---

### Milestone 11 — Parent & Admin Integration `Due: Jun 14`
- [ ] Parent dashboard wired to child progress + course visibility endpoints
- [ ] School admin screens wired to institution + roster management APIs
- [ ] Notification centre wired to notifications endpoint (real-time polling or WebSocket)
- [ ] Settings/profile screen wired to user update + avatar upload APIs
- [ ] Global error handling + loading skeleton states reviewed across all screens

---

### Milestone 12 — Testing `Due: Jun 19–28`
- [ ] Full user flow testing for all 4 roles (end-to-end journeys)
- [ ] Responsive testing: mobile (375px), tablet (768px), desktop (1280px+)
- [ ] Accessibility audit (WCAG AA: keyboard nav, ARIA labels, colour contrast)
- [ ] Performance audit (target <2s load for static screens)
- [ ] Cross-browser checks (Chrome, Firefox, Safari, Edge)
- [ ] UX polish (loading skeletons, empty states, micro-animations, transitions)
- [ ] Bug fixes + regression tests after each fix
- [ ] Final manual QA walkthrough as each role
- [ ] Product owner sign-off

---

### Milestone 13 — Launch `Due: Jun 30`
- [ ] Deploy frontend to production (Vercel / AWS)
- [ ] Configure production env vars, CDN, and domain
- [ ] Final smoke tests on live URL confirming all role flows work
- [ ] Launch confirmation

---

## Project Overview

PersonaLEARN is an AI-powered personalized learning platform where users choose **who teaches them**, not just what they learn. The core concept is licensing real educators, creators, and cultural figures as **avatars** — AI representations of those people — so learners receive content delivered in a familiar or inspiring voice.

**Tagline:** "Personalize Your Teacher, Not Just Your Content"

---

## Terminology

These are the canonical terms used across the product. Use them consistently in all UI copy, code comments, and documentation.

| Term | Meaning | Do NOT use |
|---|---|---|
| **Avatar** | An AI representation of a licensed real person (teacher, creator, expert) | Persona, character |
| **Avatar Store** | The browsable library of available avatars | Personas, Persona Store |
| **Curriculum Store** | The browsable library of available courses/topics | Courses, Course Store |
| **personaLearn** | The product/brand name — always lowercase 'p' | PersonaLearn, PersonaLEARN (except in formal headings) |

> Note: "personalized", "personal", and "personalize" are standard English words — they are not affected by the avatar/persona rename and should be used freely.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 with TypeScript |
| Build tool | Vite 6 |
| Routing | React Router 7 (`createBrowserRouter`, `NavLink`) |
| Styling | Tailwind CSS v4 (via `@tailwindcss/vite`) |
| Animation | Motion (Framer Motion v12) |
| UI primitives | Radix UI (full suite) + shadcn conventions |
| Icons | Lucide React |
| Charts | Recharts |
| Forms | React Hook Form |
| Drag & drop | React DnD |
| Package manager | pnpm (workspace) / npm fallback |

---

## Project Structure

```
PersonaLEARN_frontend/
├── index.html                  # Vite entry point (created locally)
├── vite.config.ts              # Vite config — React + Tailwind plugins, @ alias → src/
├── package.json
├── pnpm-workspace.yaml
├── guidelines/
│   └── update.md               # This file
└── src/
    ├── main.tsx                # React root mount (created locally)
    ├── app/
    │   ├── App.tsx             # RouterProvider wrapper
    │   ├── routes.tsx          # Route definitions (auth, onboarding, 4 dashboards, marketing)
    │   ├── context/
    │   │   ├── RoleContext.tsx        # Role state — active/available roles, localStorage session
    │   │   ├── OnboardingContext.tsx  # Wizard state — style, pace, media, role + initialState seed
    │   │   └── AssistantContext.tsx   # Current course/module topic for the in-course assistant
    │   ├── lib/
    │   │   ├── auth.ts                # Zod schemas (login, signup w/ role enum, forgot, verify)
    │   │   ├── assistant.ts           # In-course assistant mock replies + on-topic guardrail
    │   │   ├── mockData.ts            # Mock fixtures only — courses / quiz / badges / children / avatars
    │   │   └── api/                   # Data-access seam (UI ↔ data boundary)
    │   │       ├── client.ts              # fetch wrapper, USE_MOCKS flag, mockResolve()
    │   │       ├── resources.ts           # fetchCourses/fetchChild/… — only file importing mockData
    │   │       └── hooks.ts               # useCourses/useChildren/… → { data, loading, error }
    │   ├── pages/
    │   │   ├── Root.tsx               # Marketing layout shell (Header + Outlet + Footer)
    │   │   ├── Login.tsx              # /login — split-panel, RHF + Zod
    │   │   ├── Signup.tsx              # /signup — split-panel + 5-role card grid
    │   │   ├── ForgotPassword.tsx     # /forgot-password
    │   │   ├── VerifyEmail.tsx        # /verify-email — 6-digit OTP, success CTA → /onboarding
    │   │   ├── Home.tsx               # Marketing homepage
    │   │   ├── Creators.tsx           # Creators & educators page
    │   │   ├── About.tsx              # About the platform
    │   │   ├── NotFound.tsx           # 404 fallback
    │   │   ├── onboarding/            # M3 wizard
    │   │   │   ├── OnboardingLayout.tsx    # Stepper bar + animated step transitions
    │   │   │   ├── OnboardingNav.tsx       # Back / Next button row
    │   │   │   ├── Welcome.tsx             # Step 1
    │   │   │   ├── LearningStyle.tsx       # Step 2
    │   │   │   ├── Pace.tsx                # Step 3
    │   │   │   ├── Media.tsx               # Step 4
    │   │   │   └── RoleStep.tsx            # Step 5 — role-aware fields + dashboard handoff
    │   │   ├── student/               # M4 dashboard
    │   │   │   ├── StudentLayout.tsx
    │   │   │   ├── StudentHome.tsx
    │   │   │   ├── Catalogue.tsx
    │   │   │   ├── MyCourses.tsx
    │   │   │   ├── CourseDetail.tsx
    │   │   │   ├── ModuleViewer.tsx
    │   │   │   ├── Quiz.tsx
    │   │   │   ├── QuizResults.tsx
    │   │   │   ├── Progress.tsx
    │   │   │   └── AvatarStore.tsx
    │   │   ├── teacher/               # M5 dashboard
    │   │   │   ├── TeacherLayout.tsx
    │   │   │   ├── TeacherHome.tsx
    │   │   │   ├── Upload.tsx
    │   │   │   ├── Scripts.tsx
    │   │   │   ├── Modules.tsx
    │   │   │   ├── Avatars.tsx
    │   │   │   ├── Classes.tsx
    │   │   │   └── Analytics.tsx
    │   │   ├── parent/                # M6 dashboard
    │   │   │   ├── ParentLayout.tsx
    │   │   │   ├── ParentHome.tsx          # Children overview
    │   │   │   ├── ChildDetail.tsx         # Per-child progress + charts
    │   │   │   └── CourseVisibility.tsx    # Assigned courses + module status
    │   │   ├── admin/                 # M7 dashboard
    │   │   │   ├── AdminLayout.tsx
    │   │   │   ├── AdminHome.tsx           # Classes + teachers overview tables
    │   │   │   └── SchoolOnboarding.tsx    # Institution profile + subscription plan
    │   │   └── ErrorBoundary.tsx      # Router error element (404 + render errors)
    │   └── components/
    │       ├── Header.tsx             # Marketing top nav — active link indicator, role switcher, mobile menu
    │       ├── Footer.tsx             # Marketing footer
    │       ├── RoleSwitcher.tsx       # Role toggle pill (logged-in users only)
    │       ├── HeroSection.tsx
    │       ├── HowItWorks.tsx
    │       ├── PersonaShowcase.tsx    # Avatar Store — horizontal scroll (id="avatars")
    │       ├── TrendingCourses.tsx    # Curriculum Store — filterable grid (id="curriculum")
    │       ├── LearningFormats.tsx
    │       ├── UserTypeSelection.tsx
    │       ├── Testimonials.tsx
    │       ├── FAQSection.tsx
    │       ├── AboutResources.tsx
    │       ├── LicensingSection.tsx
    │       ├── dashboard/             # Shared shell + screens across all dashboards
    │       │   ├── DashboardLayout.tsx     # Sidebar + top nav (role switcher, user menu) + mobile drawer
    │       │   ├── PageHeader.tsx          # Title + subtitle + actions slot
    │       │   ├── NotificationCenter.tsx  # Shared notifications — filter + mark-as-read
    │       │   └── SettingsProfile.tsx     # Shared settings — profile, password, notif prefs
    │       ├── student/               # M4 reusables
    │       │   ├── VideoPlayer.tsx         # Avatar video with transcript toggle
    │       │   ├── QuizCard.tsx            # Multiple-choice card with reveal state
    │       │   ├── ProgressBar.tsx
    │       │   ├── ChatBubble.tsx          # Chat message (avatar / user)
    │       │   └── assistant/
    │       │       └── AssistantWidget.tsx # Floating in-course AI assistant (FAB + pop-up)
    │       └── teacher/               # M5 reusables
    │           ├── FileUploader.tsx        # Drag-and-drop with mock progress
    │           ├── ScriptReviewCard.tsx    # Approve / edit / regenerate / diff
    │           └── AnalyticsChart.tsx      # Recharts line + bar wrapper
    └── styles/
        ├── index.css           # Imports fonts, tailwind, theme
        ├── fonts.css
        ├── tailwind.css
        └── theme.css
```

---

## Routing

Routes are grouped by layout. Each group has its own shell — marketing routes get the marketing chrome (Header + Footer), auth/onboarding render standalone, and each dashboard sits under its own `DashboardLayout` wrapper.

**Auth (standalone, no chrome)**
| Path | Component | Notes |
|---|---|---|
| `/login` | `Login` | Username + password, RHF + Zod |
| `/signup` | `Signup` | First/last name, email, password, **role grid (5 options)** — passes role through to verify-email |
| `/forgot-password` | `ForgotPassword` | Email entry → success state |
| `/verify-email` | `VerifyEmail` | 6-digit OTP, 30s resend cooldown; success CTA → `/onboarding` |

**Onboarding (standalone, with stepper)**
| Path | Component | Notes |
|---|---|---|
| `/onboarding` | `OnboardingWelcome` | Index of the wizard |
| `/onboarding/style` | `OnboardingLearningStyle` | Visual / Auditory / Reading / Kinaesthetic |
| `/onboarding/pace` | `OnboardingPace` | Slow / Medium / Fast |
| `/onboarding/media` | `OnboardingMedia` | Video / Text / Quiz first |
| `/onboarding/role` | `OnboardingRoleStep` | Role-specific fields, then redirect to role's dashboard |

All onboarding routes share `OnboardingLayout` (motion progress bar + stepper). The layout seeds `OnboardingContext` from `location.state.role` on first mount so the role survives the verify-email → onboarding hop.

**Student dashboard** (M4 — under `StudentLayout`)
| Path | Component |
|---|---|
| `/student` | `StudentHome` |
| `/student/catalogue` | `StudentCatalogue` (grid/list, search, subject filter) |
| `/student/courses` | `StudentMyCourses` |
| `/student/courses/:courseId` | `StudentCourseDetail` |
| `/student/courses/:courseId/modules/:moduleId` | `StudentModuleViewer` |
| `/student/quiz/:courseId` | `StudentQuiz` (timer + state) |
| `/student/quiz/results` | `StudentQuizResults` (AI feedback) |
| `/student/progress` | `StudentProgress` (badges + streak) |
| `/student/avatars` | `StudentAvatarStore` |

> The in-course assistant is **not a route** — it's a floating widget mounted in `StudentLayout`, available on every student screen. See **Feature: In-course Assistant**.

**Teacher dashboard** (M5 — under `TeacherLayout`)
| Path | Component |
|---|---|
| `/teacher` | `TeacherHome` |
| `/teacher/upload` | `TeacherUpload` (drag-and-drop) |
| `/teacher/scripts` | `TeacherScripts` (approve/edit/regenerate cards) |
| `/teacher/modules` | `TeacherModules` (drag-to-reorder, publish toggle) |
| `/teacher/avatars` | `TeacherAvatars` |
| `/teacher/classes` | `TeacherClasses` (roster, bulk select) |
| `/teacher/analytics` | `TeacherAnalytics` (Recharts) |

**Parent dashboard** (M6 — under `ParentLayout`)
| Path | Component |
|---|---|
| `/parent` | `ParentHome` (children overview cards) |
| `/parent/child/:childId` | `ParentChildDetail` (stat cards + quiz/activity charts + courses) |
| `/parent/courses` | `ParentCourseVisibility` (per-child assigned courses + module status) |
| `/parent/notifications` | `NotificationCenter` (shared) |
| `/parent/settings` | `SettingsProfile` (shared) |

**School admin** (M7 — under `AdminLayout`)
| Path | Component |
|---|---|
| `/admin` | `AdminHome` (classes + teachers tables, stat cards) |
| `/admin/school` | `SchoolOnboarding` (institution + subscription plan) |
| `/admin/notifications` | `NotificationCenter` (shared) |
| `/admin/settings` | `SettingsProfile` (shared) |

The whole tree sits under `SessionRoot`, which sets `ErrorBoundary` — render errors and unmatched dashboard paths fall through to the friendly error screen.

**Marketing (under `Root` — gets Header/Footer/RoleProvider)**
| Path | Component |
|---|---|
| `/` | `Home` |
| `/creators` | `Creators` |
| `/about` | `About` |
| `*` | `NotFound` |

### Route ordering

`/student/quiz/results` is registered **before** `/student/quiz/:courseId` so React Router doesn't treat `results` as a `:courseId` param. If you add another static segment under a `:param` route, put it first.

---

## Homepage Section Order

Sections render in this order on the `/` route:

1. Hero (inline in `Home.tsx`)
2. **How It Works** — moved to top so new visitors immediately understand the product
3. Avatar Store (`PersonaShowcase`)
4. Curriculum Store (`TrendingCourses`)
5. Learning Formats
6. User Type Selection ("Who Are You?")
7. Testimonials
8. FAQ

---

## Navigation — Active Page Indicator

The `Header` uses `NavLink` (React Router) instead of plain `Link` for all route-based links. `NavLink` receives an `isActive` boolean in its `className` callback, which applies different styles depending on whether that route is currently active.

**Active style (desktop):** orange→pink gradient text + a `border-b-2 border-pink-500` underline.
**Active style (mobile):** gradient text only (no underline, cleaner in stacked layout).
**Inactive style:** `text-gray-600` with `hover:text-pink-600`.

The Home link uses the `end` prop so it only activates on exactly `/`, not on all routes.

Hash anchor links (Avatar Store `/#avatars`, Curriculum Store `/#curriculum`) are plain `<a>` tags — they scroll within the homepage and do not get active state styling. When on `/`, the Home link will be highlighted.

---

## User Roles

The platform has five roles, each representing a different relationship to learning:

| Role | Icon | Gradient | Description |
|---|---|---|---|
| Student | GraduationCap | blue → cyan | Learns content; always available to any user |
| Teacher | Users | purple → pink | Manages students, delivers AI-enhanced lessons |
| Parent | Heart | pink → red | Oversees a child's progress and activity |
| Admin | Shield | green → emerald | Institutional analytics and settings |
| Creator | Sparkles | orange → yellow | Monetizes avatar licensing to learners |

Role configs (icon, gradient, label) live in `RoleContext.tsx` as `ROLE_CONFIGS` — single source of truth. Any component needing role metadata imports from there.

---

## Feature: Login Page

### Route
`/login` — standalone, no Header or Footer.

### Layout
Split panel:
- **Left (desktop only):** Brand panel with animated gradient blobs, tagline, and 3 social proof stats (Avatars / Learners / Satisfaction). Hidden on mobile.
- **Right:** Centered form card on a white background, full-width on mobile.

### Form fields
| Field | Type | Notes |
|---|---|---|
| Role | radio grid | 5 options (Student / Teacher / Parent / Admin / Creator). Required. Demo-mode only — see below. |
| Email | email | `autoComplete="email"` |
| Password | password / text | Toggle show/hide via Eye icon |

### Demo mode (current behaviour)

Until real auth lands in M8, Login runs a hardcoded credential check:

```ts
// lib/auth.ts
export const DEMO_CREDENTIALS = {
  email: "personalearn3@gmail.com",
  password: "word3pass",
} as const;
```

The form shows a visible orange notice card with these credentials. On submit:
1. If email + password match `DEMO_CREDENTIALS`, the user is routed straight to `ROLE_DESTINATIONS[values.role]` (`/student`, `/teacher`, `/parent`, `/admin`; Creator routes to `/teacher` for now).
2. If they don't match, a "those credentials don't match the demo account" error renders.

The role picker on Login is a **demo-mode affordance** so a single account can view any dashboard. Real auth derives the role from the account itself.

**To remove demo mode later**: delete `DEMO_CREDENTIALS` from `lib/auth.ts`, drop the `role` field from `loginSchema`, remove the role picker + orange notice from `Login.tsx`, and replace the `if (emailMatches && passwordMatches)` block with the real auth call.

### Behaviour
- Field-level errors render under each input via `errors.<field>.message`.
- Submit button shows "Signing in…" and disables while loading.
- "Forgot password?" routes to `/forgot-password`.
- "Get started" link routes to `/signup`.
- Terms of Service and Privacy Policy links are placeholders.

### Auth integration (future)
Replace the demo block in `Login.tsx`'s `onSubmit` with a real API call. On success:
1. Store the session/token.
2. Set `isLoggedIn: true` in `RoleContext` (or replace the mock with real session data).
3. Redirect to the role-appropriate dashboard (`ROLE_DESTINATIONS` stays useful).

---

## Feature: Role Switcher

### What it does

Users can hold **multiple roles** on a single account (e.g. a teacher who is also a parent who also studies as a student). The Role Switcher lets them flip their active role at any time without logging out. The UI adapts to reflect the active role's context.

The Student role is always included — everyone is a learner at some level.

### Where it lives

The switcher appears in **two** places once authenticated:
- **Marketing Header** — replaces the Login/Get Started buttons when logged in.
- **Dashboard top nav** (`DashboardLayout`) — so you can switch roles from inside any dashboard without going back to the marketing site or logging out.

Selecting a role **navigates to that role's dashboard** (`switchRole` → `ROLE_DESTINATIONS[role]`), so a parent who is also a student/creator flips context in one click.

### UI behaviour

- Displays the active role as a **gradient pill** (icon + label) in that role's color.
- If the user has **more than one role**, clicking opens a dropdown of all available roles.
- Selecting a role closes the dropdown and updates immediately.
- If the user has **only one role**, the pill is static (no dropdown, no chevron).
- Clicking outside the dropdown closes it.

### Files involved

| File | Purpose |
|---|---|
| `src/app/context/RoleContext.tsx` | `RoleId`, `ROLE_CONFIGS`, `ROLE_DESTINATIONS`, `RoleProvider` (localStorage-backed session), `useRole` |
| `src/app/SessionRoot.tsx` | Pathless route element that wraps **every** route in `RoleProvider` |
| `src/app/components/RoleSwitcher.tsx` | Pill + dropdown UI; calls `switchRole` (sets active role + navigates) |
| `src/app/components/dashboard/DashboardLayout.tsx` | Renders `RoleSwitcher` in the top nav; syncs active role to the viewed dashboard; wires sign-out |
| `src/app/components/Header.tsx` | Conditionally renders `RoleSwitcher` or Login/Get Started |
| `src/app/pages/Login.tsx` | `signIn(...)` on demo login (demo account gets all 5 roles) |

### Session model

`RoleProvider` holds a `{ isLoggedIn, availableRoles, activeRole }` session persisted to
`localStorage` under `personalearn.session`. Persistence matters because the dashboards live
in **separate route trees** — moving between them triggers full reloads, and localStorage is
what carries the active/available roles across that boundary. The provider is hoisted to the
router root via `SessionRoot`, so the same session is shared by the marketing site and all
dashboards (and the provider can use `useNavigate`).

Context API:
- `signIn(roles, activeRole)` — establish a session (Login / onboarding finish).
- `signOut()` — clear it (dashboard sign-out button).
- `switchRole(role)` — set active role **and** navigate to its dashboard (the switcher).
- `setActiveRole(role)` — set active role without navigating (dashboards sync to the URL).

### Auth integration (future)

The demo `Login` calls `signIn(SIGNUP_ROLE_IDS, chosenRole)` — i.e. the shared demo account
is granted **all five roles** so the switcher is fully exercisable. When real auth lands (M8):
1. Replace the demo block with the real auth call.
2. Pass the user's actual `availableRoles` (from their account) into `signIn`.
3. Guard dashboard routes so a user can't reach a dashboard for a role they don't hold
   (the demo currently grants every role, so no guard exists yet).

---

## Local Development

```bash
npm install
npm run dev
# → http://localhost:5173
```

`index.html` and `src/main.tsx` are local-only bootstrapping files (not part of the original Figma export). They mount the React app into `#root`.

> **OneDrive caveat:** the project lives inside an OneDrive-synced folder, which can fight with `node_modules` (tens of thousands of small files trigger cloud-sync errors that break Vite bundling). If `npm install` or `npm run dev` misbehaves, pause OneDrive sync for the project folder, or relocate the repo outside OneDrive.

---

## Conventions

- **`@` alias** resolves to `src/` — use `@/app/...`, `@/styles/...` etc.
- **Tailwind v4** — configured via the `@tailwindcss/vite` plugin, not a `tailwind.config.js` file.
- **Role data is defined once** in `RoleContext.tsx` (`ROLE_CONFIGS`). Never redefine role icons/colors in other components.
- **No auth-dependent UI on public pages** — anything that requires knowing who the user is belongs behind the `isLoggedIn` check.
- **Auth routes are standalone** — pages like `/login` are registered as top-level routes outside `Root`, so they render without Header/Footer.
- **Section anchor IDs** follow the canonical terminology: `id="avatars"` and `id="curriculum"`. Nav hash links must match these exactly.

---

## Feature: Dark Mode

### How it works

Dark mode is powered by [`next-themes`](https://github.com/pacocoursey/next-themes), which is already in the project dependencies. `ThemeProvider` wraps the app in `App.tsx` with `attribute="class"` — this adds or removes the `dark` class on the `<html>` element when the user toggles.

Tailwind v4's `@custom-variant dark (&:is(.dark *))` in `theme.css` makes all `dark:` utility classes respond to that `<html class="dark">`. The `.dark` CSS variable overrides (background, foreground, card, etc.) are also already defined in `theme.css`.

### Toggle

A `ThemeToggle` component lives inside `Header.tsx`. It uses `useTheme` from `next-themes` and renders a `Moon` icon in light mode and a `Sun` icon in dark mode. It appears in both the desktop nav and the mobile header.

### Files involved

| File | Change |
|---|---|
| `src/app/App.tsx` | Wraps `RouterProvider` in `ThemeProvider` |
| `src/app/components/Header.tsx` | `ThemeToggle` button + `dark:` classes on header elements |
| `src/styles/theme.css` | `.dark` CSS variable overrides (pre-existing) |

### Extending dark mode

To add dark mode support to a component, add `dark:` Tailwind variants alongside the light-mode classes. Example:

```tsx
<div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
```

---

## Feature: Signup Page

### Route
`/signup` — standalone, no Header or Footer.

### Layout
Same split-panel as the Login page:
- **Left (desktop only):** Brand panel with animated gradient blobs and motivational copy. Hidden on mobile.
- **Right:** Centered form on a white background, full-width on mobile.

### Form fields
| Field | Type | Notes |
|---|---|---|
| Role | radio grid | 5 options (Student / Teacher / Parent / Admin / Creator). 2-col mobile, 3-col desktop. Required. |
| First name | text | `autoComplete="given-name"` |
| Last name | text | `autoComplete="family-name"` |
| Email | email | `autoComplete="email"` |
| Password | password / text | Toggle show/hide via Eye icon, `autoComplete="new-password"` |

### Role selector

The role selector is a `<fieldset>` of 5 cards. Each card is a `<label>` wrapping an `sr-only` native radio (`{...register("role")}`), so `register()` handles state and keyboard navigation works natively (arrow keys move between radios in the group).

Visual selection is driven by Tailwind's `peer-checked:` utilities, plus a `watch("role")` to surface a helper sentence under the grid describing the active role. Role IDs match `RoleId` in `RoleContext.tsx` — there's no parallel type. The whitelist of which roles appear on signup lives in `SIGNUP_ROLE_IDS` in `lib/auth.ts`.

### Validation

Schema lives in `lib/auth.ts` as `signupSchema` — paired with React Hook Form via `@hookform/resolvers`. All rules including the role enum:

```ts
export const SIGNUP_ROLE_IDS = ["Student", "Teacher", "Parent", "Admin", "Creator"] as const;

export const signupSchema = z.object({
  role: z.enum(SIGNUP_ROLE_IDS, {
    errorMap: () => ({ message: "Please choose a role to continue." }),
  }),
  firstName: z.string().trim().min(2, "Please enter your first name."),
  lastName: z.string().trim().min(2, "Please enter your last name."),
  email: z.string().trim().min(1, "Email is required.").email("Enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters.").regex(/[0-9]/, "Password must contain at least one number."),
});
```

`SignupValues` is `z.infer<typeof signupSchema>` — the role is typed as the union of role IDs, not `string`.

### Behaviour
- Field-level errors render under each input via `errors.<field>.message`.
- Submit button shows "Creating account…" and disables while loading.
- "Already have an account? Sign in" link routes to `/login`.
- Terms of Service and Privacy Policy links are placeholders.
- "Get Started" button in `Header.tsx` routes to `/signup` via `Link`.
- On success the user is sent to `/verify-email` with `{ email, role }` in router state.

### Auth integration (future)
Replace the `handleSubmit` body in `Signup.tsx` with a real API call. On success:
1. Create the user account and store the session/token.
2. Set `isLoggedIn: true` in `RoleContext`.
3. Continue navigating to `/verify-email` with the same router state. After verification, `VerifyEmail` already hands off to `/onboarding` with the role attached.

---

## Feature: Onboarding Wizard (M3)

### Route
`/onboarding` — standalone, no marketing chrome. Stepper-driven 5-step flow.

### Layout
A motion-driven progress bar plus a 5-label step row across the top. Each step page mounts inside `OnboardingLayout`'s `<Outlet />` and gets a per-step fade-in via `motion.div` keyed on `location.pathname`.

### State

`OnboardingContext` holds the full wizard state in a single `useState`:

```ts
interface OnboardingState {
  role: SignupRoleId | null;
  learningStyle: LearningStyle | null;   // Visual | Auditory | Reading | Kinaesthetic
  pace: Pace | null;                     // Slow | Medium | Fast
  media: MediaPreference | null;         // Video | Text | Quiz
  // role-specific
  gradeLevel?: string; subjectFocus?: string;
  childName?: string; schoolName?: string; expertise?: string;
}
```

The provider accepts an `initialState` prop. `OnboardingLayout` reads `location.state.role` on first mount (via a `useRef` so it doesn't re-seed on re-renders) and forwards it as `initialState={{ role }}`. This is how the role chosen at signup survives the verify-email → onboarding navigation.

### Steps
1. **Welcome** (`/onboarding`) — three info cards explaining what's next.
2. **Learning style** (`/onboarding/style`) — 2-col card grid: Visual / Auditory / Reading / Kinaesthetic. "Next" disabled until a choice is made.
3. **Pace** (`/onboarding/pace`) — vertical stack of three options with description copy.
4. **Media** (`/onboarding/media`) — 3-col grid: Video / Text / Quiz first.
5. **Role-specific** (`/onboarding/role`) — fields adapt to `state.role`:
   - **Student**: grade level + subject focus
   - **Teacher**: subjects taught + school
   - **Parent**: child's name + grade level
   - **Admin**: school name
   - **Creator**: area of expertise

   "Open my dashboard" CTA routes to the role-appropriate dashboard (Creators currently land in the teacher dashboard).

### Integration (future — M8)

Replace the `handleFinish` body in `RoleStep.tsx` with a POST to the learning preferences API. On success, navigate to the role dashboard exactly as today.

---

## Feature: In-course Assistant

### What it is

A floating AI assistant for students — a corner button (FAB) that's available on **every** student screen, not a page of its own. It nudges the student when they enter new material, and opens a compact chat pop-up for questions, explanations, and examples while they work through a lesson. It replaced the old standalone `/student/chat` page.

### Key behaviours

- **Always available, never in the way** — mounted once in `StudentLayout`; collapses to a single button.
- **Context-aware** — knows the current course/module. `ModuleViewer` and `CourseDetail` publish their topic via `useSetAssistantTopic(...)`; the assistant's greeting, nudge copy, and answers reference it.
- **Nudges** — when the student opens new material, a small prompt bubble + a pulse ring appear ("Need a hand with '<module>'?"), auto-dismissing after a few seconds.
- **Stays on topic** — if a question is off-topic, the assistant gently steers back to the active course instead of answering. This is the product rule: the assistant is a study tool pinned to the material.

### Files

| File | Purpose |
|---|---|
| `context/AssistantContext.tsx` | `AssistantProvider`, `useAssistant`, `useSetAssistantTopic(topic)` — holds the current `{ courseId, courseTitle, subject, avatarName, moduleTitle? }` |
| `lib/assistant.ts` | `generateAssistantReply`, `isOffTopic`, `assistantGreeting` — the mock brain + on-topic guardrail |
| `components/student/assistant/AssistantWidget.tsx` | The FAB, nudge bubble, and chat pop-up (reuses `ChatBubble`) |
| `pages/student/StudentLayout.tsx` | Wraps the dashboard in `AssistantProvider` and renders the widget |

### Backend integration (future — M9)

Replace `generateAssistantReply` in `lib/assistant.ts` with a call to the chatbot API (Claude, streamed). The on-topic constraint moves into a **system prompt** that pins the model to the active course/module (the current `isOffTopic` heuristic is a stand-in for that guardrail). Topic context is already available — pass `AssistantContext`'s `topic` straight into the request.

---

## Feature: Dashboard Shell

### Files

| File | Purpose |
|---|---|
| `components/dashboard/DashboardLayout.tsx` | Sidebar + top nav + mobile drawer. Takes `role`, `navItems`, optional `userName`. |
| `components/dashboard/PageHeader.tsx` | Reusable page header with title / subtitle / actions slot. |
| `pages/{student,teacher,parent,admin}/<Role>Layout.tsx` | Thin wrappers that pass per-role nav items into `DashboardLayout`. |

### Behaviour
- Desktop: persistent 256px sidebar with the role badge at the top (gradient pill from `ROLE_CONFIGS`), nav items below, "Back to home" link at the bottom.
- Mobile (< lg): sidebar collapses to a hamburger drawer.
- Top nav has search (md+), notification bell, role-coloured avatar pill, and a sign-out button that routes to `/login`.
- Active nav item uses `bg-orange-50 / text-orange-700` (light) or `bg-orange-500/10 / text-orange-300` (dark).

Per-role nav items live inside each `<Role>Layout.tsx` — easy to update without touching the shell.

---

## Data layer (the mock-data firewall)

Because the backend is landing soon, data access goes through a **single seam** so mock data never sprawls across screens and the swap to real APIs is mechanical.

```
lib/api/
├── client.ts      # fetch wrapper (VITE_API_URL), USE_MOCKS flag, mockResolve() with latency
├── resources.ts   # fetchCourses(), fetchChild(id), … — the ONLY file that imports mockData
└── hooks.ts       # useCourses(), useChildren(), … → { data, loading, error }
lib/mockData.ts    # fixtures only (Course, QuizQuestion, Badge, ChildOverview, AvatarOption)
```

**Rules:**
- Screens import from `lib/api/hooks` (or `resources` for one-off calls). **Never import `mockData` directly in a screen.**
- `USE_MOCKS` is `true` whenever `VITE_API_URL` is unset, so the app runs fully on fixtures today — with real loading/error/empty states exercised via `mockResolve`'s simulated latency.
- Fixtures map: `COURSES` (student screens), `SAMPLE_QUIZ` (quiz + results), `BADGES` (progress), `CHILDREN` / `CHILD_DETAILS` (parent overview + detail/visibility), `NOTIFICATIONS` (shared notification centre), `CLASSES` / `TEACHERS` (admin overview), `AVATARS` (avatar store + teacher avatars).
- Hooks: `useCourses`, `useCourse`, `useQuiz`, `useBadges`, `useChildren`, `useChild`, `useChildDetail`, `useCourseVisibility`, `useNotifications`, `useClasses`, `useTeachers`, `useAvatars`.

**Wiring the backend (M8–M11):** set `VITE_API_URL`, then for each `fetch*` in `resources.ts` delete the mock branch so only the `apiGet`/`apiSend` path remains. When all are swapped, delete `mockData.ts`. No screen changes.

> Migration status: all **M6 (parent)** and **M7 (admin)** screens read through the seam. Pre-seam **student/teacher** screens still import `mockData` (or hold inline mock, e.g. `TeacherClasses` `ROSTER`, `CourseDetail`/`ModuleViewer` module lists) and are being migrated onto hooks incrementally.

---

## Progress Log

### 2026-06-11 (later 2) — M6 + M7 complete
- **M6 Parent dashboard built** — `ChildDetail` (stat cards + quiz-score line chart + weekly-activity bar chart via the existing `AnalyticsChart`, plus active-course list), `CourseVisibility` (per-child assigned courses with a module-status grid), and notifications via the shared `NotificationCenter`. Replaced the `ParentPlaceholder` stubs (file deleted).
- **M7 Admin dashboard built** — `AdminHome` (stat cards + classes table + teachers table) replacing the Construction placeholder, and `SchoolOnboarding` (logo upload, institution name, subscription-plan picker).
- **Shared screens** — `NotificationCenter` (filter by type + mark-as-read) and `SettingsProfile` (avatar/name/password/notification prefs), both used by parent and admin. Added `ErrorBoundary` as the router error element (friendly 404 + render-error screen) and a **user-menu dropdown** in the dashboard top nav (Settings + Sign out).
- **Data seam extended** — new fixtures (`CHILD_DETAILS`, `NOTIFICATIONS`, `CLASSES`, `TEACHERS`) + fetchers + hooks (`useChildDetail`, `useCourseVisibility`, `useNotifications`, `useClasses`, `useTeachers`). All new screens read through hooks — no new inline mock data. `vite build` green (2735 modules).

### 2026-06-11 (later)
- **Avatar chat → floating in-course assistant** — replaced the standalone `/student/chat` page with a persistent pop-up assistant (`components/student/assistant/AssistantWidget.tsx`) mounted once in `StudentLayout`. It sits as a corner button, nudges the student when they enter new material, and opens a compact chat. Context (current course/module) flows through `AssistantContext` — `ModuleViewer` and `CourseDetail` publish their topic via `useSetAssistantTopic`. The reply logic + on-topic guardrail live in `lib/assistant.ts` (mock now; swaps for the Claude chatbot API in M9, where the on-topic rule becomes a system prompt). Removed the "Avatar chat" sidebar nav item, the `/student/chat` route, and `pages/student/Chat.tsx` (the `ChatBubble` reusable is retained). See **Feature: In-course Assistant**.

### 2026-06-11
- **Role switching fixed (multi-role accounts)** — previously the switcher lived only in the marketing Header and the dashboards had no provider at all, so once inside a dashboard you couldn't change roles without logging out. Fixes:
  - `RoleProvider` hoisted to the router root via new `SessionRoot.tsx` — role state is now shared across the marketing site and every dashboard route tree.
  - Session is **localStorage-backed** (`personalearn.session`) so active/available roles survive the full reloads that happen when crossing route trees.
  - `RoleSwitcher` added to the `DashboardLayout` top nav; switching a role navigates to that role's dashboard (`switchRole`).
  - Demo `Login` now calls `signIn` with **all 5 roles**, so the personaLearn demo account can flip between Student/Teacher/Parent/Admin/Creator freely. Onboarding finish also establishes a session. Sign-out now clears it.
  - Deduped `ROLE_DESTINATIONS` (was copied in `Login.tsx` + `RoleStep.tsx`) into `RoleContext.tsx`. `vite build` green.

### 2026-06-10
- **Tracker reconciled with code** — M6 (Parent) and M7 (Admin) were marked "scaffolded/next" but are **shell only**: `ParentHome` is the lone real parent screen, and every `/admin` route renders a Construction placeholder. Status banner corrected. M8–M11 (integration) are blocked on the backend.
- **Data-access seam added** (`lib/api/`) — `client.ts` (fetch wrapper + `USE_MOCKS` + `mockResolve`), `resources.ts` (per-resource fetchers; the only file importing `mockData`), `hooks.ts` (`useCourses`/`useChildren`/… returning `{ data, loading, error }`). Caps mock-data sprawl ahead of the backend and makes M8–M11 a per-endpoint body swap rather than a screen rewrite. See **Data layer**.
- **ParentHome migrated to the seam** — now reads `useChildren()` with skeleton/error/empty states instead of importing `CHILDREN`. Serves as the template for M6/M7 screens. `vite build` green.
- **Homepage hero — rotating taglines** (`Home.tsx`) — added a `HERO_TAGLINES` rotator (Messi coaching, learn from your favourite professor, WFH homework help, become a creator, "teach your way, learn your way") that cross-fades every 3.5s under the static headline via `AnimatePresence`.
- **Curriculum Store card redesign** (`TrendingCourses.tsx`) — course cards now show teacher attribution (with a hover tooltip for years teaching), star rating, price, and an animated completion-rate bar, plus a "Personalize this course" CTA. Card layout switched to a flex column so CTAs align across the grid. *Note: this card data is still inline demo content in the component — fold into the data seam (`AVATARS`/`COURSES` shapes) before backend wiring so it doesn't drift.*

### 2026-05-31 (later)
- **Demo mode added to Login** — Single shared credential pair (`personalearn3@gmail.com` / `word3pass`) exported from `lib/auth.ts` as `DEMO_CREDENTIALS`. Login form now shows the credentials in a visible orange notice, includes a 5-option role picker, and routes straight to the chosen dashboard on match. Lets clients demo any role without going through signup → verify-email.
- **Verify-email demo hint** — Added a small orange notice clarifying that any 6 digits accepts (no real email is sent yet). The Zod check still validates length + digits.
- **Docker fully removed** — Dropped `Dockerfile`, `docker-compose.yml`, Docker server settings in `vite.config.ts`, and the `# Docker` block in `.gitignore`. Local dev is now plain `npm install && npm run dev`.

### 2026-05-31
- **M2 finished** — Role selector added to Signup as a 5-option card grid (2-col mobile, 3-col desktop). Schema in `lib/auth.ts` now exposes `SIGNUP_ROLE_IDS` + `SignupRoleId` and the form requires a role before submit. Sign-up navigation now passes the chosen role through to verify-email and onboarding.
- **M1 routing landed** — `routes.tsx` now mounts dashboard route trees under `/student`, `/teacher`, `/parent`, `/admin`. A shared `DashboardLayout` (sidebar + top nav + role-coloured avatar) sits under `components/dashboard/`; each role exports a thin layout wrapper with its own nav items.
- **M3 onboarding wizard built** — Standalone `OnboardingLayout` under `/onboarding` with an animated motion progress bar. Five steps (Welcome → Style → Pace → Media → Role) backed by a new `OnboardingContext` that seeds the chosen role from verify-email's nav state. `VerifyEmail` "Continue" CTA now routes to `/onboarding` instead of back to login.
- **M4 student dashboard scaffolded** — 8 screens (Home, Catalogue, MyCourses, CourseDetail, ModuleViewer, Quiz, QuizResults, Progress, Chat, AvatarStore) wired up with mock data from new `lib/mockData.ts`. New reusables: `VideoPlayer`, `QuizCard`, `ProgressBar`, `ChatBubble` (all under `components/student/`).
- **M5 teacher dashboard scaffolded** — 7 screens (Home, Upload, Scripts, Modules, Avatars, Classes, Analytics). New reusables: `FileUploader` (drag-and-drop with progress), `ScriptReviewCard` (approve / edit / regenerate / diff), `AnalyticsChart` (Recharts line + bar). Analytics charts use Recharts, which is already in the deps.
- **Parent + Admin shells** — minimal placeholder pages so the routes don't 404 ahead of M6 / M7.

### 2026-05-18
- **Repo cleanup** — removed a stale duplicate `personalearn/` directory (an older snapshot with its own `.git`, missing the Signup page).
- **Forgot Password screen** — created `ForgotPassword.tsx` at `/forgot-password`; email entry with a "check your email" success state and resend option. Login's "Forgot password?" link now routes here.
- **Email Verification screen** — created `VerifyEmail.tsx` at `/verify-email`; 6-digit OTP entry (shadcn `input-otp`), 30s resend cooldown, and a verified success state. Signup redirects here after account creation.
- **Validation migration** — added `zod` + `@hookform/resolvers`; introduced `src/app/lib/auth.ts` as the single source of truth for auth form schemas. Login and Signup retrofitted to React Hook Form + Zod with field-level error messages. Signup name field split into first/last name.
- **Link fixes** — corrected `HowItWorks.tsx` and `About.tsx` "Get Started" CTAs to use React Router `Link` instead of the Lucide `Link` icon.

### 2026-05-04
- **Hero redesign** — stripped down to a single headline, one subtitle line, search bar, "Learn from" pills, and a social proof stats row. Removed the gradient background blobs and three overlapping text paragraphs.
- **Dark mode** — wired up `next-themes` `ThemeProvider` in `App.tsx`; added `ThemeToggle` (Sun/Moon) to `Header.tsx` for both desktop and mobile; dark CSS variables were already defined in `theme.css`.
- **Signup page** — created `Signup.tsx` with split-panel layout matching the Login page; registered `/signup` route in `routes.tsx`; wired the "Get Started" button in `Header.tsx` to navigate to `/signup`.
