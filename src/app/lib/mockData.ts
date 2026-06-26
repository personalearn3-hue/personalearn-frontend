// Mock data for dashboard scaffolds. Replace with API calls in M9–M11.

export interface Course {
  id: string;
  title: string;
  subject: string;
  avatar: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  modules: number;
  durationHours: number;
  progress: number;
  enrolled: boolean;
}

export const COURSES: Course[] = [
  {
    id: "calc-101",
    title: "Calculus, simplified",
    subject: "Mathematics",
    avatar: "Prof. Adetayo",
    level: "Intermediate",
    modules: 12,
    durationHours: 8,
    progress: 64,
    enrolled: true,
  },
  {
    id: "phys-waves",
    title: "Waves & Optics",
    subject: "Physics",
    avatar: "Dr. Okonkwo",
    level: "Intermediate",
    modules: 10,
    durationHours: 6,
    progress: 28,
    enrolled: true,
  },
  {
    id: "chem-organic",
    title: "Organic Chemistry foundations",
    subject: "Chemistry",
    avatar: "Mr. Bello",
    level: "Beginner",
    modules: 14,
    durationHours: 9,
    progress: 0,
    enrolled: false,
  },
  {
    id: "lit-african",
    title: "Modern African Literature",
    subject: "Literature",
    avatar: "Ms. Aminata",
    level: "Beginner",
    modules: 8,
    durationHours: 5,
    progress: 0,
    enrolled: false,
  },
  {
    id: "hist-postcol",
    title: "Post-colonial West Africa",
    subject: "History",
    avatar: "Prof. Adetayo",
    level: "Intermediate",
    modules: 9,
    durationHours: 6,
    progress: 0,
    enrolled: false,
  },
  {
    id: "econ-intro",
    title: "Microeconomics from scratch",
    subject: "Economics",
    avatar: "Dr. Eze",
    level: "Beginner",
    modules: 11,
    durationHours: 7,
    progress: 100,
    enrolled: true,
  },
];

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
  correctId: string;
  explanation: string;
}

export const SAMPLE_QUIZ: QuizQuestion[] = [
  {
    id: "q1",
    prompt: "Which derivative rule applies to f(x) = x² · sin(x)?",
    options: [
      { id: "a", label: "Power rule only" },
      { id: "b", label: "Product rule" },
      { id: "c", label: "Chain rule" },
      { id: "d", label: "Quotient rule" },
    ],
    correctId: "b",
    explanation:
      "x² · sin(x) is a product of two functions, so the product rule applies: (uv)' = u'v + uv'.",
  },
  {
    id: "q2",
    prompt: "What is the limit of (sin x) / x as x → 0?",
    options: [
      { id: "a", label: "0" },
      { id: "b", label: "1" },
      { id: "c", label: "Undefined" },
      { id: "d", label: "Infinity" },
    ],
    correctId: "b",
    explanation: "A classic result — lim(x→0) sin(x)/x = 1, used as the basis for many derivatives.",
  },
  {
    id: "q3",
    prompt: "If f(x) = e^(2x), what is f'(x)?",
    options: [
      { id: "a", label: "e^(2x)" },
      { id: "b", label: "2e^(2x)" },
      { id: "c", label: "(2x)e^(2x-1)" },
      { id: "d", label: "ln(2) · e^(2x)" },
    ],
    correctId: "b",
    explanation: "Apply the chain rule: derivative of e^u is e^u · u'. Here u = 2x so u' = 2.",
  },
];

export interface Badge {
  id: string;
  label: string;
  description: string;
  unlocked: boolean;
}

export const BADGES: Badge[] = [
  { id: "first-lesson", label: "First Lesson", description: "Completed your first lesson", unlocked: true },
  { id: "streak-7", label: "7-day Streak", description: "Practised 7 days in a row", unlocked: true },
  { id: "quiz-master", label: "Quiz Master", description: "Score 100% on three quizzes", unlocked: false },
  { id: "course-finisher", label: "Course Finisher", description: "Complete a full course", unlocked: true },
  { id: "polyglot", label: "Polyglot", description: "Learn from 5 different avatars", unlocked: false },
  { id: "deep-thinker", label: "Deep Thinker", description: "Watch 10h of lessons", unlocked: false },
];

export interface ChildOverview {
  id: string;
  name: string;
  grade: string;
  activeCourses: number;
  completion: number;
  weeklyMinutes: number;
}

export const CHILDREN: ChildOverview[] = [
  { id: "sample", name: "Tomi", grade: "JSS2", activeCourses: 3, completion: 62, weeklyMinutes: 215 },
  { id: "ife", name: "Ife", grade: "Primary 5", activeCourses: 2, completion: 41, weeklyMinutes: 130 },
];

// ── Parent: per-child detail + course visibility (M6) ─────────────────────────
export interface ChartPoint {
  label: string;
  value: number;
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

export const CHILD_DETAILS: Record<string, ChildDetail> = {
  sample: {
    id: "sample",
    name: "Tomi",
    grade: "JSS2",
    activeCourses: 3,
    completion: 62,
    weeklyMinutes: 215,
    avgQuizScore: 78,
    modulesCompleted: 21,
    modulesTotal: 34,
    quizScores: [
      { label: "Wk 1", value: 65 },
      { label: "Wk 2", value: 72 },
      { label: "Wk 3", value: 70 },
      { label: "Wk 4", value: 81 },
      { label: "Wk 5", value: 78 },
      { label: "Wk 6", value: 88 },
    ],
    weeklyActivity: [
      { label: "Mon", value: 35 },
      { label: "Tue", value: 50 },
      { label: "Wed", value: 20 },
      { label: "Thu", value: 45 },
      { label: "Fri", value: 30 },
      { label: "Sat", value: 25 },
      { label: "Sun", value: 10 },
    ],
    courses: [
      { id: "calc-101", title: "Calculus, simplified", subject: "Mathematics", avatar: "Prof. Adetayo", progress: 64, modulesCompleted: 8, modulesTotal: 12, lastActive: "2h ago" },
      { id: "phys-waves", title: "Waves & Optics", subject: "Physics", avatar: "Dr. Okonkwo", progress: 28, modulesCompleted: 3, modulesTotal: 10, lastActive: "Yesterday" },
      { id: "econ-intro", title: "Microeconomics from scratch", subject: "Economics", avatar: "Dr. Eze", progress: 100, modulesCompleted: 11, modulesTotal: 11, lastActive: "3 days ago" },
    ],
  },
  ife: {
    id: "ife",
    name: "Ife",
    grade: "Primary 5",
    activeCourses: 2,
    completion: 41,
    weeklyMinutes: 130,
    avgQuizScore: 71,
    modulesCompleted: 9,
    modulesTotal: 22,
    quizScores: [
      { label: "Wk 1", value: 60 },
      { label: "Wk 2", value: 64 },
      { label: "Wk 3", value: 75 },
      { label: "Wk 4", value: 69 },
      { label: "Wk 5", value: 73 },
      { label: "Wk 6", value: 71 },
    ],
    weeklyActivity: [
      { label: "Mon", value: 20 },
      { label: "Tue", value: 25 },
      { label: "Wed", value: 30 },
      { label: "Thu", value: 15 },
      { label: "Fri", value: 20 },
      { label: "Sat", value: 12 },
      { label: "Sun", value: 8 },
    ],
    courses: [
      { id: "lit-african", title: "Modern African Literature", subject: "Literature", avatar: "Ms. Aminata", progress: 55, modulesCompleted: 5, modulesTotal: 8, lastActive: "5h ago" },
      { id: "chem-organic", title: "Organic Chemistry foundations", subject: "Chemistry", avatar: "Mr. Bello", progress: 28, modulesCompleted: 4, modulesTotal: 14, lastActive: "2 days ago" },
    ],
  },
};

// ── Notifications (shared notification centre — M7) ────────────────────────────
export type NotificationType = "progress" | "alert" | "message" | "system";

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

export const NOTIFICATIONS: NotificationItem[] = [
  { id: "n1", type: "progress", title: "Tomi finished a module", body: "Completed “Worked examples” in Calculus, simplified.", time: "2h ago", read: false },
  { id: "n2", type: "alert", title: "Quiz score dropped", body: "Ife scored 48% on the latest Chemistry quiz — below their average.", time: "5h ago", read: false },
  { id: "n3", type: "message", title: "Message from Prof. Adetayo", body: "Great progress this week — keep practising the product rule.", time: "Yesterday", read: false },
  { id: "n4", type: "progress", title: "Weekly digest ready", body: "Your children studied 345 minutes this week, up 12%.", time: "Yesterday", read: true },
  { id: "n5", type: "system", title: "New avatars available", body: "3 new avatars were added to the Avatar Store.", time: "2 days ago", read: true },
  { id: "n6", type: "alert", title: "Subscription renews soon", body: "Your School plan renews on 30 Jun. Update billing if needed.", time: "3 days ago", read: true },
];

// ── School admin: classes + teachers (M7) ──────────────────────────────────────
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

export const CLASSES: ClassOverview[] = [
  { id: "c1", name: "JSS2 Mathematics", subject: "Mathematics", teacher: "Prof. Adetayo", students: 32, avgProgress: 64 },
  { id: "c2", name: "SSS1 Physics", subject: "Physics", teacher: "Dr. Okonkwo", students: 28, avgProgress: 47 },
  { id: "c3", name: "SSS2 Chemistry", subject: "Chemistry", teacher: "Mr. Bello", students: 24, avgProgress: 38 },
  { id: "c4", name: "JSS3 Literature", subject: "Literature", teacher: "Ms. Aminata", students: 30, avgProgress: 72 },
];

export const TEACHERS: TeacherOverview[] = [
  { id: "t1", name: "Prof. Adetayo", email: "adetayo@school.edu", subjects: ["Maths", "Physics"], classes: 2, students: 60 },
  { id: "t2", name: "Dr. Okonkwo", email: "okonkwo@school.edu", subjects: ["Physics"], classes: 1, students: 28 },
  { id: "t3", name: "Mr. Bello", email: "bello@school.edu", subjects: ["Chemistry"], classes: 1, students: 24 },
  { id: "t4", name: "Ms. Aminata", email: "aminata@school.edu", subjects: ["Literature"], classes: 1, students: 30 },
  { id: "t5", name: "Dr. Eze", email: "eze@school.edu", subjects: ["Economics"], classes: 1, students: 26 },
];

export interface AvatarOption {
  id: string;
  name: string;
  bio: string;
  subjects: string[];
  gradient: string;
}

export const AVATARS: AvatarOption[] = [
  { id: "adetayo", name: "Prof. Adetayo", bio: "Maths and physics, 20+ years", subjects: ["Maths", "Physics"], gradient: "from-orange-500 to-pink-600" },
  { id: "okonkwo", name: "Dr. Okonkwo", bio: "Experimental physicist", subjects: ["Physics"], gradient: "from-purple-500 to-pink-500" },
  { id: "bello", name: "Mr. Bello", bio: "Chemistry teacher, NECO examiner", subjects: ["Chemistry"], gradient: "from-blue-500 to-cyan-500" },
  { id: "aminata", name: "Ms. Aminata", bio: "Literature & creative writing", subjects: ["Literature"], gradient: "from-pink-500 to-red-500" },
  { id: "eze", name: "Dr. Eze", bio: "Economics PhD, World Bank", subjects: ["Economics"], gradient: "from-green-500 to-emerald-500" },
  { id: "ola", name: "Coach Ola", bio: "Mentor for study habits", subjects: ["Skills"], gradient: "from-orange-500 to-yellow-500" },
];
