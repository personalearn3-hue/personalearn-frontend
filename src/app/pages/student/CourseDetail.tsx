import { Link, useParams } from "react-router";
import { CheckCircle2, Clock, Lock, Play } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { ProgressBar } from "../../components/student/ProgressBar";
import { COURSES } from "../../lib/mockData";
import { useSetAssistantTopic } from "../../context/AssistantContext";

const MODULES = Array.from({ length: 8 }).map((_, i) => ({
  id: `m${i + 1}`,
  title: [
    "Foundations & vocabulary",
    "First principles",
    "Worked examples",
    "Practice set A",
    "Edge cases",
    "Mid-course quiz",
    "Real-world applications",
    "Capstone project",
  ][i],
  durationMin: 12 + i * 3,
  status: i < 3 ? "done" : i === 3 ? "current" : "locked",
}));

export function StudentCourseDetail() {
  const { courseId } = useParams();
  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];

  useSetAssistantTopic({
    courseId: course.id,
    courseTitle: course.title,
    subject: course.subject,
    avatarName: course.avatar,
  });

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto">
      <div className="rounded-3xl bg-gradient-to-br from-orange-500 via-pink-600 to-purple-600 text-white p-8 mb-8">
        <p className="text-xs uppercase tracking-wider text-white/70">{course.subject}</p>
        <h1 className="text-3xl sm:text-4xl font-bold mt-1">{course.title}</h1>
        <p className="mt-2 text-white/80">
          Taught by {course.avatar} · {course.modules} modules · {course.durationHours}h
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {course.enrolled ? (
            <Link
              to={`/student/courses/${course.id}/modules/m4`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-orange-700 rounded-xl font-medium hover:bg-orange-50 transition-colors"
            >
              <Play className="h-4 w-4" />
              Continue learning
            </Link>
          ) : (
            <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-orange-700 rounded-xl font-medium hover:bg-orange-50 transition-colors">
              Enrol for free
            </button>
          )}
        </div>

        {course.enrolled && (
          <div className="mt-6 max-w-sm">
            <ProgressBar value={course.progress} label="Your progress" />
          </div>
        )}
      </div>

      <PageHeader title="Modules" subtitle="Complete modules in order to unlock the next." />

      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800">
        {MODULES.map((module, idx) => {
          const isLocked = module.status === "locked";
          return (
            <div key={module.id} className="flex items-center gap-4 px-5 py-4">
              <div
                className={`h-10 w-10 rounded-xl flex items-center justify-center ${
                  module.status === "done"
                    ? "bg-green-100 text-green-700"
                    : module.status === "current"
                      ? "bg-orange-100 text-orange-700"
                      : "bg-gray-100 text-gray-400 dark:bg-gray-800"
                }`}
              >
                {module.status === "done" ? (
                  <CheckCircle2 className="h-5 w-5" />
                ) : isLocked ? (
                  <Lock className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500">Module {idx + 1}</p>
                <p className="font-medium text-gray-900 dark:text-white truncate">
                  {module.title}
                </p>
                <p className="text-xs text-gray-500 mt-0.5 inline-flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {module.durationMin} min
                </p>
              </div>
              {!isLocked && (
                <Link
                  to={`/student/courses/${course.id}/modules/${module.id}`}
                  className="text-sm text-orange-600 hover:text-pink-600"
                >
                  {module.status === "done" ? "Review" : "Start"} →
                </Link>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
