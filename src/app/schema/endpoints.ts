// Single source of truth for API endpoint paths.
//
// Paths are relative to API_BASE (see lib/api/client.ts). Centralising them here
// means a renamed route changes in ONE place and every fetcher — across all three
// teammates' feature modules — picks it up. Functions are used for paths with params.

export const ENDPOINTS = {
  // ── Auth (Tasks 2 & 3: Sign-Up / Log-In) ──────────────────────────────────
  auth: {
    signup: "/users/signup",
    login: "/users/login",
    logout: "/auth/logout",
    verifyEmail: "/auth/verify-email",
    forgotPassword: "/auth/forgot-password",
  },

  // ── Curriculum / Courses (Tasks 4 & 5: Create / Enroll) ────────────────────
  // The product calls a course a "curriculum" — same entity, see schema/course.ts.
  courses: {
    list: "/courses",
    detail: (id: string) => `/courses/${id}`,
    create: "/courses",
    enroll: (id: string) => `/courses/${id}/enroll`,
    unenroll: (id: string) => `/courses/${id}/enroll`,
    quiz: (id: string) => `/courses/${id}/quiz`,
  },

  // ── Quiz (Tasks 6 & 7: Select Quiz / Quiz Explanation) ─────────────────────
  quiz: {
    explanation: (quizId: string, questionId: string) =>
      `/quizzes/${quizId}/questions/${questionId}/explanation`,
  },

  // ── Current user ───────────────────────────────────────────────────────────
  me: {
    badges: "/me/badges",
    enrollments: "/me/enrollments",
  },

  // ── Parent dashboard ───────────────────────────────────────────────────────
  parent: {
    children: "/parent/children",
    child: (id: string) => `/parent/children/${id}`,
    childDetail: (id: string) => `/parent/children/${id}/detail`,
    courseVisibility: "/parent/course-visibility",
  },

  // ── School admin ───────────────────────────────────────────────────────────
  admin: {
    classes: "/admin/classes",
    teachers: "/admin/teachers",
  },

  notifications: "/notifications",
  avatars: "/avatars",
} as const;
