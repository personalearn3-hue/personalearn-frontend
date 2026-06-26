// Course / curriculum contracts (Tasks 4 & 5: Create / Enroll in Curriculum).
//
// "Course" and "curriculum" are the same entity — the codebase uses Course, the
// product brief uses curriculum. One canonical shape powers the catalogue,
// my-courses, course detail, and the enrollment flow.

/** Difficulty banding shown on course cards. */
export type CourseLevel = "Beginner" | "Intermediate" | "Advanced";

export interface Course {
  id: string;
  title: string;
  subject: string;
  avatar: string;
  level: CourseLevel;
  modules: number;
  durationHours: number;
  /** 0–100 completion for the current student. */
  progress: number;
  /** Whether the current student is enrolled. Flipped by the enroll flow. */
  enrolled: boolean;
}

// ── Create Curriculum (Task 4) ───────────────────────────────────────────────
/** POST /courses body — fields a creator supplies for a new curriculum. */
export interface CreateCourseRequest {
  title: string;
  subject: string;
  avatar: string;
  level: CourseLevel;
  modules: number;
  durationHours: number;
}

// ── Enroll in Curriculum (Task 5 — Abimbola) ─────────────────────────────────
/** Lifecycle of a student's link to a course; drives the enroll button UI. */
export type EnrollmentStatus = "not-enrolled" | "enrolling" | "enrolled";

/** Returned by the enroll endpoint; reflects the student's link to a course. */
export interface Enrollment {
  courseId: string;
  status: EnrollmentStatus;
  /** ISO timestamp, or null when not yet enrolled. */
  enrolledAt: string | null;
  progress: number;
}

/** POST /courses/:id/enroll body. The server infers the user from the session. */
export interface EnrollRequest {
  courseId: string;
}
