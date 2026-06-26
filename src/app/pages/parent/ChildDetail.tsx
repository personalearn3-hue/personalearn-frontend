import { Link, useParams } from "react-router";
import { ArrowLeft, BookOpen, Clock, Target, Trophy } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { ProgressBar } from "../../components/student/ProgressBar";
import { AnalyticsChart } from "../../components/teacher/AnalyticsChart";
import { useChildDetail } from "../../lib/api/hooks";

export function ParentChildDetail() {
  const { childId } = useParams();
  const { data: child, loading, error } = useChildDetail(childId ?? "");

  if (loading) {
    return (
      <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto space-y-4">
        <div className="h-8 w-40 rounded bg-gray-100 dark:bg-gray-800 animate-pulse" />
        <div className="grid sm:grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 animate-pulse" />
          ))}
        </div>
        <div className="h-64 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 animate-pulse" />
      </div>
    );
  }

  if (error || !child) {
    return (
      <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto">
        <Link to="/parent" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-orange-600 mb-4">
          <ArrowLeft className="h-4 w-4" /> Back to overview
        </Link>
        <p className="text-sm text-gray-500">
          {error ? "Couldn't load this child's progress." : "We couldn't find that child."}
        </p>
      </div>
    );
  }

  const stats = [
    { label: "Course completion", value: `${child.completion}%`, Icon: Target },
    { label: "Avg quiz score", value: `${child.avgQuizScore}%`, Icon: Trophy },
    { label: "Modules done", value: `${child.modulesCompleted}/${child.modulesTotal}`, Icon: BookOpen },
    { label: "This week", value: `${child.weeklyMinutes} min`, Icon: Clock },
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto">
      <Link to="/parent" className="inline-flex items-center gap-1 text-sm text-gray-500 hover:text-orange-600 mb-4">
        <ArrowLeft className="h-4 w-4" /> Back to overview
      </Link>

      <PageHeader title={child.name} subtitle={`${child.grade} · ${child.activeCourses} active courses`} />

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
            <s.Icon className="h-5 w-5 text-orange-500 mb-2" />
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <AnalyticsChart type="line" title="Quiz scores over time" data={child.quizScores} color="#f97316" />
        <AnalyticsChart type="bar" title="Time on platform this week (min)" data={child.weeklyActivity} color="#ec4899" />
      </div>

      {/* Courses */}
      <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Active courses</h2>
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800">
        {child.courses.map((c) => (
          <div key={c.id} className="flex items-center gap-4 px-5 py-4">
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-900 dark:text-white truncate">{c.title}</p>
              <p className="text-xs text-gray-500">
                {c.subject} · {c.avatar} · {c.modulesCompleted}/{c.modulesTotal} modules · {c.lastActive}
              </p>
              <div className="mt-2 max-w-md">
                <ProgressBar value={c.progress} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
