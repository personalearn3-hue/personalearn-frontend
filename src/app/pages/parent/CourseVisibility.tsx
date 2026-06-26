import { Link } from "react-router";
import { CheckCircle2, Lock, Play } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { useCourseVisibility } from "../../lib/api/hooks";

// Shows which courses are assigned to each child and how far along each module set is.
function moduleStatus(completed: number, total: number, index: number) {
  if (index < completed) return "done" as const;
  if (index === completed && completed < total) return "current" as const;
  return "locked" as const;
}

export function ParentCourseVisibility() {
  const { data: children, loading, error } = useCourseVisibility();

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto">
      <PageHeader title="Course visibility" subtitle="Courses assigned to each child and their module status." />

      {loading && (
        <div className="space-y-4">
          {[0, 1].map((i) => (
            <div key={i} className="h-40 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 animate-pulse" />
          ))}
        </div>
      )}

      {error && <p className="text-sm text-red-600 dark:text-red-400">Couldn't load course visibility.</p>}

      <div className="space-y-6">
        {children?.map((child) => (
          <section key={child.id}>
            <div className="flex items-center gap-2 mb-3">
              <h2 className="text-sm font-semibold text-gray-900 dark:text-white">{child.name}</h2>
              <span className="text-xs text-gray-500">· {child.grade}</span>
              <Link to={`/parent/child/${child.id}`} className="ml-auto text-xs text-orange-600 hover:text-pink-600">
                View progress →
              </Link>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {child.courses.map((c) => (
                <div key={c.id} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 dark:text-white truncate">{c.title}</p>
                      <p className="text-xs text-gray-500">{c.subject} · {c.avatar}</p>
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300 shrink-0">
                      {c.modulesCompleted}/{c.modulesTotal}
                    </span>
                  </div>

                  {/* Module status dots */}
                  <div className="flex flex-wrap gap-1.5">
                    {Array.from({ length: c.modulesTotal }).map((_, i) => {
                      const status = moduleStatus(c.modulesCompleted, c.modulesTotal, i);
                      return (
                        <span
                          key={i}
                          title={`Module ${i + 1} — ${status}`}
                          className={`h-6 w-6 rounded-md flex items-center justify-center ${
                            status === "done"
                              ? "bg-green-100 text-green-700 dark:bg-green-500/15"
                              : status === "current"
                                ? "bg-orange-100 text-orange-700 dark:bg-orange-500/15"
                                : "bg-gray-100 text-gray-400 dark:bg-gray-800"
                          }`}
                        >
                          {status === "done" ? (
                            <CheckCircle2 className="h-3.5 w-3.5" />
                          ) : status === "current" ? (
                            <Play className="h-3 w-3" />
                          ) : (
                            <Lock className="h-3 w-3" />
                          )}
                        </span>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
