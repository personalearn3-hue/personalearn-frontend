import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { ProgressBar } from "../../components/student/ProgressBar";
import { useChildren } from "../../lib/api/hooks";

export function ParentHome() {
  const { data: children, loading, error } = useChildren();

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto">
      <PageHeader title="Your children" subtitle="A quick view of each child's progress this week." />

      {loading && (
        <div className="grid sm:grid-cols-2 gap-4">
          {[0, 1].map((i) => (
            <div
              key={i}
              className="h-44 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 animate-pulse"
            />
          ))}
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">
          Couldn't load your children right now. Please try again.
        </p>
      )}

      {!loading && !error && children?.length === 0 && (
        <p className="text-sm text-gray-500">No children are linked to your account yet.</p>
      )}

      <div className="grid sm:grid-cols-2 gap-4">
        {children?.map((c) => (
          <Link
            key={c.id}
            to={`/parent/child/${c.id}`}
            className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 hover:border-orange-300 transition-colors"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-sm text-gray-500">{c.grade}</p>
                <p className="text-xl font-bold text-gray-900 dark:text-white">{c.name}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-gray-400" />
            </div>
            <ProgressBar value={c.completion} label="Course completion" />
            <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-lg bg-gray-50 dark:bg-gray-800 px-3 py-2">
                <p className="text-gray-500">Active courses</p>
                <p className="font-semibold text-gray-900 dark:text-white">{c.activeCourses}</p>
              </div>
              <div className="rounded-lg bg-gray-50 dark:bg-gray-800 px-3 py-2">
                <p className="text-gray-500">This week</p>
                <p className="font-semibold text-gray-900 dark:text-white">{c.weeklyMinutes} min</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
