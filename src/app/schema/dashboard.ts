// Dashboard contracts — learner gamification, parent monitoring, school admin,
// notifications, and avatars. Not part of the current integration tasks, but
// extracted here so mockData.ts has a single source of truth for every type.

import type { ChartPoint } from "./common";

// ── Learner ──────────────────────────────────────────────────────────────────
export interface Badge {
  id: string;
  label: string;
  description: string;
  unlocked: boolean;
}

export interface AvatarOption {
  id: string;
  name: string;
  bio: string;
  subjects: string[];
  gradient: string;
}

// ── Parent: per-child overview + detail ──────────────────────────────────────
export interface ChildOverview {
  id: string;
  name: string;
  grade: string;
  activeCourses: number;
  completion: number;
  weeklyMinutes: number;
}

export interface ChildCourse {
  id: string;
  title: string;
  subject: string;
  avatar: string;
  progress: number;
  modulesCompleted: number;
  modulesTotal: number;
  lastActive: string;
}

export interface ChildDetail extends ChildOverview {
  avgQuizScore: number;
  modulesCompleted: number;
  modulesTotal: number;
  quizScores: ChartPoint[]; // score timeline
  weeklyActivity: ChartPoint[]; // minutes on platform per day
  courses: ChildCourse[];
}

// ── Notifications (shared notification centre) ────────────────────────────────
export type NotificationType = "progress" | "alert" | "message" | "system";

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

// ── School admin: classes + teachers ─────────────────────────────────────────
export interface ClassOverview {
  id: string;
  name: string;
  subject: string;
  teacher: string;
  students: number;
  avgProgress: number;
}

export interface TeacherOverview {
  id: string;
  name: string;
  email: string;
  subjects: string[];
  classes: number;
  students: number;
}
