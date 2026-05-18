# PersonaLEARN Frontend — Project Documentation

---

## Frontend Progress Tracker

> Check off each activity as you complete it. Grouped by milestone in delivery order.

> **⚠️ Status as of 2026-05-18 — behind schedule.**
> Original due dates below are kept for the record. Actual position:
> - **M1 (UI Planning)** — partial: design system + shadcn done; routing & wireframes outstanding.
> - **M2 (Auth Screens)** — nearly complete: Login, Signup, Forgot Password, and Email Verification built, all with Zod + React Hook Form validation, loading states, and field-level errors. Only the role selector on Signup remains.
> - **M3 (Onboarding)** — not started (was due May 9).
> - **M4 (Student Dashboard)** — not started (was due today).
> Recovery focus: finish the M2 role selector, then M1 wireframes.

### Milestone 1 — UI Planning & Setup `Due: Apr 10`
- [x] Design system defined — colours, typography scale, spacing
- [x] shadcn/ui component library set up
- [ ] Routing architecture planned for all 4 roles (Student, Teacher, Parent, School Admin)
- [ ] Wireframes created for every screen

---

### Milestone 2 — Auth Screens `Due: May 5`
- [x] Login screen (`Login.tsx`)
- [x] Registration / Signup screen (`Signup.tsx`)
- [ ] Role selector on Registration screen (Student / Teacher / Parent / School Admin)
- [x] Forgot Password screen
- [x] Email Verification screen
- [x] Zod + React Hook Form validation on all auth screens
- [x] Loading states, error banners, field-level validation messages on all auth screens

---

### Milestone 3 — Onboarding & Preferences Screens `Due: May 9`
- [ ] Step 1 — Welcome screen
- [ ] Step 2 — Learning style selector (Visual / Auditory / Reading / Kinaesthetic)
- [ ] Step 3 — Pace preference (Slow / Medium / Fast)
- [ ] Step 4 — Media preference (Video / Text / Quiz-first)
- [ ] Step 5 — Role-specific setup screen
- [ ] Animated progress stepper component
- [ ] Back / Next navigation between steps

---

### Milestone 4 — Student Dashboard Screens `Due: May 18`
- [ ] Home / Overview screen (enrolled courses, progress summary cards)
- [ ] Course Catalogue screen (grid/list toggle, search, filter by subject)
- [ ] Course Detail screen (module list with locked/unlocked states, enrol CTA)
- [ ] Module Viewer screen (avatar video player, transcript toggle, prev/next nav)
- [ ] Quiz screen (question cards, multiple choice, timer, answer highlight)
- [ ] Quiz Results & AI Feedback screen (score, wrong answer explanations, retry)
- [ ] Progress & Achievements screen (completion %, badges, streak)
- [ ] Chatbot Widget UI (text chat + voice toggle, message bubbles)
- [ ] Reusable: video player component
- [ ] Reusable: quiz card component
- [ ] Reusable: progress bar component
- [ ] Reusable: chatbot bubble component

---

### Milestone 5 — Teacher Dashboard Screens `Due: May 24`
- [ ] Teacher home screen (class overview stats, recent student activity feed)
- [ ] Curriculum upload screen (drag-and-drop uploader, subject/grade tagging, progress bar)
- [ ] AI script review screen (micro-script cards with approve/edit/regenerate, diff view)
- [ ] Module management screen (drag-and-drop reorder, publish/unpublish toggle, preview)
- [ ] Avatar selection screen (prebuilt grid picker + custom avatar file upload)
- [ ] Class management screen (student roster table, assign/remove courses, bulk actions)
- [ ] Teacher analytics screen (per-student progress table, quiz score charts, completion rates)
- [ ] Reusable: file uploader component
- [ ] Reusable: script review card component
- [ ] Reusable: analytics chart component

---

### Milestone 6 — Parent Dashboard Screens `Due: May 27`
- [ ] Parent home screen (children overview cards with progress snapshot)
- [ ] Child progress detail screen (modules completed, quiz scores timeline, time-on-platform)
- [ ] Course visibility screen (courses assigned to child, module status)
- [ ] Notification / report screen (weekly progress digest cards, alert banners)

---

### Milestone 7 — School Admin & Shared Screens `Due: May 31`
- [ ] School admin home screen (all classes and teachers overview table)
- [ ] School onboarding screen (institution name, logo upload, subscription plan)
- [ ] Notification centre (shared across all roles, mark-as-read, filter by type)
- [ ] Settings & profile screen (avatar upload, display name, password change, notification prefs)
- [ ] 404 / error boundary screens
- [ ] Global navigation components: collapsible sidebar per role, top nav with user menu, breadcrumbs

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
├── vite.config.ts              # Vite config — React + Tailwind plugins, @ alias → src/, Docker server settings
├── package.json
├── pnpm-workspace.yaml
├── Dockerfile                  # Node 20 Alpine container definition
├── docker-compose.yml          # Dev container — mounts src/, isolates node_modules
├── .dockerignore               # Excludes node_modules and .git from Docker build
├── guidelines/
│   └── PersonaLEARN-Docs.md    # This file
└── src/
    ├── main.tsx                # React root mount (created locally)
    ├── app/
    │   ├── App.tsx             # RouterProvider wrapper
    │   ├── routes.tsx          # Route definitions
    │   ├── context/
    │   │   └── RoleContext.tsx # Role state — active role, available roles, mock session
    │   ├── pages/
    │   │   ├── Root.tsx        # Layout shell (Header + Outlet + Footer), wraps RoleProvider
    │   │   ├── Login.tsx       # Standalone login page — username + password form
    │   │   ├── Signup.tsx      # Standalone signup page — name, email, password form
    │   │   ├── Home.tsx        # Marketing homepage
    │   │   ├── Creators.tsx    # Creators & educators page
    │   │   ├── About.tsx       # About the platform
    │   │   └── NotFound.tsx    # 404 fallback
    │   └── components/
    │       ├── Header.tsx           # Fixed top nav — active link indicator, role switcher, mobile menu
    │       ├── Footer.tsx           # Footer with links and social icons
    │       ├── RoleSwitcher.tsx     # Role toggle pill (logged-in users only)
    │       ├── HeroSection.tsx      # Full-screen hero with image carousel
    │       ├── HowItWorks.tsx       # 4-step onboarding explainer — first section after hero
    │       ├── PersonaShowcase.tsx  # Avatar Store — horizontal scroll of avatar cards (id="avatars")
    │       ├── TrendingCourses.tsx  # Curriculum Store — filterable grid of topics (id="curriculum")
    │       ├── LearningFormats.tsx  # Video / Podcast / Slides / Documents formats
    │       ├── UserTypeSelection.tsx # "Who Are You?" — Student, Teacher, Parent, Admin, Creator
    │       ├── Testimonials.tsx     # Stats + learner quotes
    │       ├── FAQSection.tsx       # Accordion FAQ
    │       ├── AboutResources.tsx   # Mission statement + resource links
    │       └── LicensingSection.tsx # Creator monetization / avatar licensing CTA
    └── styles/
        ├── index.css           # Imports fonts, tailwind, theme
        ├── fonts.css
        ├── tailwind.css
        └── theme.css
```

---

## Routing

| Path | Component | Layout | Description |
|---|---|---|---|
| `/login` | `Login` | Standalone (no Header/Footer) | Login page — username + password form |
| `/signup` | `Signup` | Standalone (no Header/Footer) | Signup page — name, email, password form |
| `/` | `Home` | Root | Marketing homepage |
| `/creators` | `Creators` | Root | Creators & avatar licensing info |
| `/about` | `About` | Root | About the platform |
| `*` | `NotFound` | Root | 404 catch-all |

Routes under `Root` get the persistent `Header`, `Footer`, and `RoleProvider`. Auth routes (e.g. `/login`) sit outside `Root` and render standalone — full-page layouts with no nav chrome.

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
| Username | text | `autoComplete="username"` |
| Password | password / text | Toggle show/hide via Eye icon |

### Behaviour
- Client-side empty-field validation before submit, inline error message.
- Submit button shows "Signing in…" and disables while loading.
- "Forgot password?" is a placeholder link (`#forgot`) — to be wired later.
- "Get started" link routes to `/signup`.
- Terms of Service and Privacy Policy links are placeholders.

### Auth integration (future)
Replace the `handleSubmit` body in `Login.tsx` with a real API call. On success:
1. Store the session/token.
2. Set `isLoggedIn: true` in `RoleContext` (or replace the mock with real session data).
3. Redirect the user to their role-appropriate dashboard.

---

## Feature: Role Switcher

### What it does

Users can hold **multiple roles** on a single account (e.g. a teacher who is also a parent who also studies as a student). The Role Switcher lets them flip their active role at any time without logging out. The UI adapts to reflect the active role's context.

The Student role is always included — everyone is a learner at some level.

### Where it lives

The switcher appears in the **Header**, replacing the Login/Get Started buttons when the user is authenticated. It is **not visible on the public marketing site** — it only renders post-login.

### UI behaviour

- Displays the active role as a **gradient pill** (icon + label) in that role's color.
- If the user has **more than one role**, clicking opens a dropdown of all available roles.
- Selecting a role closes the dropdown and updates immediately.
- If the user has **only one role**, the pill is static (no dropdown, no chevron).
- Clicking outside the dropdown closes it.

### Files involved

| File | Purpose |
|---|---|
| `src/app/context/RoleContext.tsx` | Defines `RoleId`, `ROLE_CONFIGS`, `RoleProvider`, `useRole` hook |
| `src/app/components/RoleSwitcher.tsx` | Pill + dropdown UI |
| `src/app/pages/Root.tsx` | Wraps layout in `RoleProvider` |
| `src/app/components/Header.tsx` | Conditionally renders `RoleSwitcher` or Login/Get Started |

### Auth integration (future)

The context currently runs off a **mock session** in `RoleContext.tsx`:

```ts
const MOCK_SESSION = {
  isLoggedIn: false,
  availableRoles: ["Teacher", "Parent", "Student"],
  defaultRole: "Teacher",
};
```

When real auth lands:
1. Replace `MOCK_SESSION` with the actual session/user object from your auth provider.
2. `availableRoles` comes from the user's account (chosen during sign-up).
3. `isLoggedIn` reflects authenticated state.
4. Consider persisting `activeRole` to session/`localStorage` so it survives page refreshes.

To preview the logged-in header locally, flip `isLoggedIn: true` in the mock session.

---

## Local Development

### Why Docker?

The project lives inside an OneDrive-synced folder. OneDrive tries to sync every file in `node_modules` (tens of thousands of tiny files), which causes read failures and cloud sync errors that prevent Vite from bundling the app. Docker solves this by running Node and installing `node_modules` **inside a container** — OneDrive never touches them. It also makes the project portable: anyone can clone the repo and run it with a single command, no local Node install needed.

### Docker Setup (recommended)

Three files were added to support this:

| File | Purpose |
|---|---|
| `Dockerfile` | Defines the container — uses Node 20 Alpine, installs deps inside the image, exposes port 5173 |
| `docker-compose.yml` | Orchestrates the container — mounts your local `src/` for hot reload, but keeps `node_modules` isolated inside the container so OneDrive never interferes |
| `.dockerignore` | Prevents the local `node_modules` and `.git` from being copied into the Docker build context |

`vite.config.ts` was also updated with a `server` block: `host: true` exposes Vite outside the container, and `usePolling: true` enables hot reload on Windows (Docker volume mounts can't use native file watchers).

### Starting the app with Docker

Make sure Docker Desktop is running, then:

```bash
# First time (or after changing package.json) — builds the image and starts
docker compose up --build

# Every time after that
docker compose up

# Stop the container
docker compose down
```

Open `http://localhost:5173` in your browser.

> **Note:** If you add or remove a package from `package.json`, re-run `docker compose up --build` so the image reinstalls dependencies.

### Running without Docker (fallback)

If Docker is unavailable, you can still run locally — but `node_modules` must be outside OneDrive or the OneDrive sync must be paused:

```bash
npm install
npm run dev
# → http://localhost:5173
```

`index.html` and `src/main.tsx` are local-only bootstrapping files (not part of the original Figma export). They mount the React app into `#root`.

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
| Full name | text | `autoComplete="name"` |
| Email | email | `autoComplete="email"` |
| Password | password / text | Toggle show/hide via Eye icon, `autoComplete="new-password"` |

### Behaviour
- Client-side empty-field validation before submit, inline error message.
- Submit button shows "Creating account…" and disables while loading.
- "Already have an account? Sign in" link routes to `/login`.
- Terms of Service and Privacy Policy links are placeholders.
- "Get Started" button in `Header.tsx` now routes to `/signup` via `Link`.

### Auth integration (future)
Replace the `handleSubmit` body in `Signup.tsx` with a real API call. On success:
1. Create the user account and store the session/token.
2. Set `isLoggedIn: true` in `RoleContext`.
3. Redirect to role selection or onboarding flow.

---

## Progress Log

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
