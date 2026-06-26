import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Grid3X3, List, Search } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { COURSES } from "../../lib/mockData";

const SUBJECTS = ["All", "Mathematics", "Physics", "Chemistry", "Literature", "History", "Economics"];

export function StudentCatalogue() {
  const [query, setQuery] = useState("");
  const [subject, setSubject] = useState("All");
  const [view, setView] = useState<"grid" | "list">("grid");

  const filtered = useMemo(() => {
    return COURSES.filter((c) => {
      const matchesSubject = subject === "All" || c.subject === subject;
      const matchesQuery =
        !query || c.title.toLowerCase().includes(query.toLowerCase()) ||
        c.avatar.toLowerCase().includes(query.toLowerCase());
      return matchesSubject && matchesQuery;
    });
  }, [query, subject]);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
      <PageHeader
        title="Course catalogue"
        subtitle="Browse every avatar-led course we offer."
        actions={
          <div className="flex items-center gap-1 p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <button
              onClick={() => setView("grid")}
              className={`p-1.5 rounded ${view === "grid" ? "bg-white dark:bg-gray-900 text-orange-600" : "text-gray-500"}`}
              aria-label="Grid view"
            >
              <Grid3X3 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setView("list")}
              className={`p-1.5 rounded ${view === "list" ? "bg-white dark:bg-gray-900 text-orange-600" : "text-gray-500"}`}
              aria-label="List view"
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        }
      />

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="search"
            placeholder="Search courses or avatars…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 text-sm text-gray-900 dark:text-white"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto">
          {SUBJECTS.map((s) => (
            <button
              key={s}
              onClick={() => setSubject(s)}
              className={`whitespace-nowrap px-3 py-2 rounded-lg text-sm transition-colors ${
                subject === s
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16 text-gray-500">No courses match your search.</div>
      ) : view === "grid" ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((course) => (
            <Link
              key={course.id}
              to={`/student/courses/${course.id}`}
              className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 hover:border-orange-300 hover:shadow-sm transition-all"
            >
              <p className="text-xs text-orange-600 font-medium">{course.subject}</p>
              <h3 className="font-semibold text-gray-900 dark:text-white mt-1">
                {course.title}
              </h3>
              <p className="text-sm text-gray-500 mt-1">{course.avatar}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                <span>{course.modules} modules · {course.durationHours}h</span>
                <span className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800">
                  {course.level}
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800">
          {filtered.map((course) => (
            <Link
              key={course.id}
              to={`/student/courses/${course.id}`}
              className="flex items-center justify-between px-5 py-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            >
              <div>
                <p className="text-xs text-orange-600">{course.subject}</p>
                <h3 className="font-semibold text-gray-900 dark:text-white">{course.title}</h3>
                <p className="text-sm text-gray-500">{course.avatar}</p>
              </div>
              <div className="text-right text-xs text-gray-500">
                <p>{course.modules} modules</p>
                <p>{course.durationHours}h · {course.level}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
