import { Link, useParams } from "react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { VideoPlayer } from "../../components/student/VideoPlayer";
import { COURSES } from "../../lib/mockData";
import { useSetAssistantTopic } from "../../context/AssistantContext";

const MODULE_TITLE = "Worked examples";

export function StudentModuleViewer() {
  const { courseId, moduleId } = useParams();
  const course = COURSES.find((c) => c.id === courseId) ?? COURSES[0];
  const moduleNum = parseInt(moduleId?.replace("m", "") ?? "1", 10);

  // Tell the floating assistant what the student is currently studying.
  useSetAssistantTopic({
    courseId: course.id,
    courseTitle: course.title,
    subject: course.subject,
    avatarName: course.avatar,
    moduleTitle: `Module ${moduleNum}: ${MODULE_TITLE}`,
  });

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto">
      <Link
        to={`/student/courses/${course.id}`}
        className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-orange-600 mb-4"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {course.title}
      </Link>

      <div className="grid lg:grid-cols-[1fr_280px] gap-6">
        <div>
          <p className="text-xs text-orange-600 mb-1">Module {moduleNum}</p>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Worked examples
          </h1>

          <VideoPlayer
            title="Worked examples"
            avatarName={course.avatar}
            transcript="In this lesson we'll work through three problems step by step. We'll start with a simple product rule example, then move to a chain rule application, and finish with a tricky problem that combines both."
          />

          <div className="mt-6 prose prose-sm max-w-none dark:prose-invert">
            <h3 className="text-gray-900 dark:text-white">In this module</h3>
            <ul className="text-gray-600 dark:text-gray-400">
              <li>Three solved problems with narration</li>
              <li>Common pitfalls and how to avoid them</li>
              <li>Practice set with hints</li>
            </ul>
          </div>

          <div className="mt-8 flex items-center justify-between">
            <Link
              to={`/student/courses/${course.id}/modules/m${Math.max(1, moduleNum - 1)}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-orange-300"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </Link>
            <Link
              to={`/student/quiz/${course.id}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-600 to-pink-600 text-white rounded-xl hover:shadow-md"
            >
              Take the quiz
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 h-fit">
          <p className="text-xs uppercase tracking-wider text-gray-500 mb-3">In this course</p>
          <ul className="space-y-1.5 text-sm">
            {Array.from({ length: 8 }).map((_, i) => {
              const num = i + 1;
              const isCurrent = num === moduleNum;
              const isDone = num < moduleNum;
              return (
                <li key={i}>
                  <Link
                    to={`/student/courses/${course.id}/modules/m${num}`}
                    className={`flex items-center gap-2 px-2 py-1.5 rounded ${
                      isCurrent
                        ? "bg-orange-50 dark:bg-orange-500/10 text-orange-700 dark:text-orange-300 font-medium"
                        : isDone
                          ? "text-gray-500"
                          : "text-gray-400"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                    ) : (
                      <span className="h-3.5 w-3.5 rounded-full border border-current" />
                    )}
                    Module {num}
                  </Link>
                </li>
              );
            })}
          </ul>
        </aside>
      </div>
    </div>
  );
}
