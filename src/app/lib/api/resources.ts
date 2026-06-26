// Resource fetchers — the ONLY module allowed to reference mock fixtures.
//
// Each function has two branches: a mock branch (current) and the real endpoint (commented
// shape ready for the backend). When wiring M8–M11, delete the mock branch and the
// `mockData` import — nothing else in the app imports fixtures directly.

import {
  COURSES,
  SAMPLE_QUIZ,
  BADGES,
  CHILDREN,
  CHILD_DETAILS,
  NOTIFICATIONS,
  CLASSES,
  TEACHERS,
  AVATARS,
  type Course,
  type QuizQuestion,
  type Badge,
  type ChildOverview,
  type ChildDetail,
  type NotificationItem,
  type ClassOverview,
  type TeacherOverview,
  type AvatarOption,
} from "../mockData";
import { USE_MOCKS, mockResolve, apiGet } from "./client";

export function fetchCourses(): Promise<Course[]> {
  return USE_MOCKS ? mockResolve(COURSES) : apiGet<Course[]>("/courses");
}

export function fetchCourse(id: string): Promise<Course | null> {
  return USE_MOCKS
    ? mockResolve(COURSES.find((c) => c.id === id) ?? null)
    : apiGet<Course>(`/courses/${id}`);
}

export function fetchQuiz(courseId: string): Promise<QuizQuestion[]> {
  return USE_MOCKS ? mockResolve(SAMPLE_QUIZ) : apiGet<QuizQuestion[]>(`/courses/${courseId}/quiz`);
}

export function fetchBadges(): Promise<Badge[]> {
  return USE_MOCKS ? mockResolve(BADGES) : apiGet<Badge[]>("/me/badges");
}

export function fetchChildren(): Promise<ChildOverview[]> {
  return USE_MOCKS ? mockResolve(CHILDREN) : apiGet<ChildOverview[]>("/parent/children");
}

export function fetchChild(id: string): Promise<ChildOverview | null> {
  return USE_MOCKS
    ? mockResolve(CHILDREN.find((c) => c.id === id) ?? null)
    : apiGet<ChildOverview>(`/parent/children/${id}`);
}

export function fetchChildDetail(id: string): Promise<ChildDetail | null> {
  return USE_MOCKS
    ? mockResolve(CHILD_DETAILS[id] ?? null)
    : apiGet<ChildDetail>(`/parent/children/${id}/detail`);
}

/** Per-child course visibility for the parent dashboard. */
export function fetchCourseVisibility(): Promise<ChildDetail[]> {
  return USE_MOCKS
    ? mockResolve(Object.values(CHILD_DETAILS))
    : apiGet<ChildDetail[]>("/parent/course-visibility");
}

export function fetchNotifications(): Promise<NotificationItem[]> {
  return USE_MOCKS ? mockResolve(NOTIFICATIONS) : apiGet<NotificationItem[]>("/notifications");
}

export function fetchClasses(): Promise<ClassOverview[]> {
  return USE_MOCKS ? mockResolve(CLASSES) : apiGet<ClassOverview[]>("/admin/classes");
}

export function fetchTeachers(): Promise<TeacherOverview[]> {
  return USE_MOCKS ? mockResolve(TEACHERS) : apiGet<TeacherOverview[]>("/admin/teachers");
}

export function fetchAvatars(): Promise<AvatarOption[]> {
  return USE_MOCKS ? mockResolve(AVATARS) : apiGet<AvatarOption[]>("/avatars");
}
