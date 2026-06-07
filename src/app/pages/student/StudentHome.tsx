import { Link } from "react-router";
import { ArrowRight, Calendar, Flame, GraduationCap, Trophy } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { ProgressBar } from "../../components/student/ProgressBar";
import { COURSES } from "../../lib/mockData";

const STATS = [
  { label: "Active courses", value: "3", Icon: GraduationCap, accent: "from-blue-500 to-cyan-500" },
  { label: "Current streak", value: "7 days", Icon: Flame, accent: "from-orange-500 to-pink-600" },
  { label: "Hours this week", value: "4.2", Icon: Calendar, accent: "from-purple-500 to-pink-500" },
  { label: "Badges earned", value: "3", Icon: Trophy, accent: "from-green-500 to-emerald-500" },
];

export function StudentHome() {
  const inProgress = COURSES.filter((c) => c.enrolled && c.progress < 100);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
      <PageHeader
        title="Welcome back, Persona👋"
        subtitle="Pick up where you left off, or explore something new."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-gray-200 dark:border-gray-800 
            bg-white dark:bg-gray-900 p-4"
          >
            <div
              className={`h-9 w-9 rounded-lg bg-gradient-to-br ${s.accent} flex 
              items-center justify-center text-white mb-3`}
            >
              <s.Icon className="h-4 w-4" />
            </div>
            <p className="text-xs text-gray-500">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-0.5">
              {s.value}
            </p>
          </div>
        ))}
      </div>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Continue learning
          </h2>
          <Link
            to="/student/courses"
            className="text-sm text-orange-600 hover:text-pink-600 inline-flex items-center gap-1"
          >
            All courses <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          {inProgress.map((course) => (
            <Link
              key={course.id}
              to={`/student/courses/${course.id}`}
              className="rounded-2xl border border-gray-200 dark:border-gray-800 
              bg-white dark:bg-gray-900 p-5 hover:border-orange-300 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs text-orange-600">{course.subject}</p>
                  <h3 className="font-semibold text-gray-900 dark:text-white mt-0.5">
                    {course.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">with {course.avatar}</p>
                </div>
                <span className="text-xs text-gray-500">{course.modules} modules</span>
              </div>
              <ProgressBar value={course.progress} />
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Recommended for you
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {COURSES.filter((c) => !c.enrolled)
            .slice(0, 3)
            .map((course) => (
              <Link
                key={course.id}
                to={`/student/courses/${course.id}`}
                className="rounded-2xl border border-gray-200 dark:border-gray-800 
                bg-white dark:bg-gray-900 p-5 hover:border-orange-300 transition-colors"
              >
                <p className="text-xs text-orange-600">{course.subject}</p>
                <h3 className="font-semibold text-gray-900 dark:text-white mt-1">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-500 mt-2">{course.avatar}</p>
                <div className="mt-3 flex items-center gap-2 text-xs text-gray-500">
                  <span>{course.modules} modules</span>
                  <span>•</span>
                  <span>{course.durationHours}h</span>
                  <span>•</span>
                  <span>{course.level}</span>
                </div>
              </Link>
            ))}
        </div>
      </section>
    </div>
  );
}
