# PersonaLEARN Frontend — Project Documentation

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
- "Get started" link routes to `/` (signup flow TBD).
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
