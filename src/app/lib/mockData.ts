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
