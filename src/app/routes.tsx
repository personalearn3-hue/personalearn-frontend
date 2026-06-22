import { createBrowserRouter } from "react-router";
import { SessionRoot } from "./SessionRoot";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Creators } from "./pages/Creators";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { ForgotPassword } from "./pages/ForgotPassword";
import { VerifyEmail } from "./pages/VerifyEmail";

// Onboarding (M3)
import { OnboardingLayout } from "./pages/onboarding/OnboardingLayout";
import { OnboardingWelcome } from "./pages/onboarding/Welcome";
import { OnboardingLearningStyle } from "./pages/onboarding/LearningStyle";
import { OnboardingPace } from "./pages/onboarding/Pace";
import { OnboardingMedia } from "./pages/onboarding/Media";
import { OnboardingRoleStep } from "./pages/onboarding/RoleStep";

// Student dashboard (M4)
import { StudentLayout } from "./pages/student/StudentLayout";
import { StudentHome } from "./pages/student/StudentHome";
import { StudentCatalogue } from "./pages/student/Catalogue";
import { StudentMyCourses } from "./pages/student/MyCourses";
import { StudentCourseDetail } from "./pages/student/CourseDetail";
import { StudentModuleViewer } from "./pages/student/ModuleViewer";
import { StudentQuiz } from "./pages/student/Quiz";
import { StudentQuizResults } from "./pages/student/QuizResults";
import { StudentProgress } from "./pages/student/Progress";
import { StudentAvatarStore } from "./pages/student/AvatarStore";

// Teacher dashboard (M5)
import { TeacherLayout } from "./pages/teacher/TeacherLayout";
import { TeacherHome } from "./pages/teacher/TeacherHome";
import { TeacherUpload } from "./pages/teacher/Upload";
import { TeacherScripts } from "./pages/teacher/Scripts";
import { TeacherModules } from "./pages/teacher/Modules";
import { TeacherAvatars } from "./pages/teacher/Avatars";
import { TeacherClasses } from "./pages/teacher/Classes";
import { TeacherAnalytics } from "./pages/teacher/Analytics";

// Parent dashboard (M6)
import { ParentLayout } from "./pages/parent/ParentLayout";
import { ParentHome } from "./pages/parent/ParentHome";
import { ParentChildDetail } from "./pages/parent/ChildDetail";
import { ParentCourseVisibility } from "./pages/parent/CourseVisibility";

// School admin (M7)
import { AdminLayout } from "./pages/admin/AdminLayout";
import { AdminHome } from "./pages/admin/AdminHome";
import { SchoolOnboarding } from "./pages/admin/SchoolOnboarding";

// Creator (paused — own placeholder dashboard)
import { CreatorLayout } from "./pages/creator/CreatorLayout";
import { CreatorHome } from "./pages/creator/CreatorHome";

// Shared (M7)
import { NotificationCenter } from "./components/dashboard/NotificationCenter";
import { SettingsProfile } from "./components/dashboard/SettingsProfile";
import { ErrorBoundary } from "./pages/ErrorBoundary";

export const router = createBrowserRouter([
  {
    // Session boundary — RoleProvider wraps every route (marketing + all dashboards)
    Component: SessionRoot,
    ErrorBoundary: ErrorBoundary,
    children: [
  // Auth routes — standalone, no Header/Footer
  { path: "/login", Component: Login },
  { path: "/signup", Component: Signup },
  { path: "/forgot-password", Component: ForgotPassword },
  { path: "/verify-email", Component: VerifyEmail },

  // Onboarding flow — standalone with stepper
  {
    path: "/onboarding",
    Component: OnboardingLayout,
    children: [
      { index: true, Component: OnboardingWelcome },
      { path: "style", Component: OnboardingLearningStyle },
      { path: "pace", Component: OnboardingPace },
      { path: "media", Component: OnboardingMedia },
      { path: "role", Component: OnboardingRoleStep },
    ],
  },

  // Student dashboard
  {
    path: "/student",
    Component: StudentLayout,
    children: [
      { index: true, Component: StudentHome },
      { path: "catalogue", Component: StudentCatalogue },
      { path: "courses", Component: StudentMyCourses },
      { path: "courses/:courseId", Component: StudentCourseDetail },
      { path: "courses/:courseId/modules/:moduleId", Component: StudentModuleViewer },
      { path: "quiz/results", Component: StudentQuizResults },
      { path: "quiz/:courseId", Component: StudentQuiz },
      { path: "progress", Component: StudentProgress },
      { path: "avatars", Component: StudentAvatarStore },
    ],
  },

  // Teacher dashboard
  {
    path: "/teacher",
    Component: TeacherLayout,
    children: [
      { index: true, Component: TeacherHome },
      { path: "upload", Component: TeacherUpload },
      { path: "scripts", Component: TeacherScripts },
      { path: "modules", Component: TeacherModules },
      { path: "avatars", Component: TeacherAvatars },
      { path: "classes", Component: TeacherClasses },
      { path: "analytics", Component: TeacherAnalytics },
    ],
  },

  // Parent dashboard (M6)
  {
    path: "/parent",
    Component: ParentLayout,
    children: [
      { index: true, Component: ParentHome },
      { path: "child/:childId", Component: ParentChildDetail },
      { path: "courses", Component: ParentCourseVisibility },
      {
        path: "notifications",
        element: (
          <NotificationCenter
            title="Notifications & reports"
            subtitle="Weekly digests and alerts for your children."
          />
        ),
      },
      { path: "settings", element: <SettingsProfile defaultName="Mrs Eze" /> },
    ],
  },

  // School admin (M7)
  {
    path: "/admin",
    Component: AdminLayout,
    children: [
      { index: true, Component: AdminHome },
      { path: "school", Component: SchoolOnboarding },
      { path: "notifications", element: <NotificationCenter /> },
      { path: "settings", element: <SettingsProfile defaultName="Mrs Bello" /> },
    ],
  },

  // Creator dashboard (paused — placeholder, no longer reroutes to teacher)
  {
    path: "/creator",
    Component: CreatorLayout,
    children: [{ index: true, Component: CreatorHome }],
  },

  // Main marketing routes — wrapped in Root layout
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "creators", Component: Creators },
      { path: "about", Component: About },
      { path: "*", Component: NotFound },
    ],
  },
    ],
  },
]);
