import { Link } from "react-router";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { ProgressBar } from "../../components/student/ProgressBar";
import { COURSES } from "../../lib/mockData";

export function StudentMyCourses() {
  const enrolled = COURSES.filter((c) => c.enrolled);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl mx-auto">
      <PageHeader
        title="My courses"
        subtitle={`${enrolled.length} courses · ${enrolled.filter((c) => c.progress === 100).length} completed`}
      />

      {enrolled.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-12 text-center">
          <p className="text-gray-500 mb-4">You haven't enrolled in anything yet.</p>
          <Link
            to="/student/catalogue"
            className="inline-flex px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-pink-600 text-white"
          >
            Browse catalogue
          </Link>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {enrolled.map((c) => (
            <Link
              key={c.id}
              to={`/student/courses/${c.id}`}
              className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 hover:border-orange-300 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="text-xs text-orange-600">{c.subject}</p>
                  <h3 className="font-semibold text-gray-900 dark:text-white mt-1">{c.title}</h3>
                  <p className="text-xs text-gray-500 mt-1">{c.avatar}</p>
                </div>
                {c.progress === 100 && (
                  <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                    Done
                  </span>
                )}
              </div>
              <ProgressBar value={c.progress} />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
