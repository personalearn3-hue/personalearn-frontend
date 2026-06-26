import { GraduationCap, Layers, TrendingUp, Users } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { useClasses, useTeachers } from "../../lib/api/hooks";

export function AdminHome() {
  const { data: classes, loading: classesLoading, error: classesError } = useClasses();
  const { data: teachers, loading: teachersLoading, error: teachersError } = useTeachers();

  const totalStudents = (classes ?? []).reduce((sum, c) => sum + c.students, 0);
  const avgCompletion =
    classes && classes.length
      ? Math.round(classes.reduce((sum, c) => sum + c.avgProgress, 0) / classes.length)
      : 0;

  const stats = [
    { label: "Classes", value: classes?.length ?? "—", Icon: Layers },
    { label: "Teachers", value: teachers?.length ?? "—", Icon: GraduationCap },
    { label: "Students", value: totalStudents || "—", Icon: Users },
    { label: "Avg completion", value: `${avgCompletion}%`, Icon: TrendingUp },
  ];

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl mx-auto">
      <PageHeader title="School admin" subtitle="Overview of classes, teachers, and performance." />

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4">
            <s.Icon className="h-5 w-5 text-orange-500 mb-2" />
            <p className="text-2xl font-bold text-gray-900 dark:text-white">{s.value}</p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Classes table */}
      <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Classes</h2>
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden mb-8">
        {classesLoading ? (
          <div className="h-40 animate-pulse bg-gray-50 dark:bg-gray-900" />
        ) : classesError ? (
          <p className="p-5 text-sm text-red-600 dark:text-red-400">Couldn't load classes.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/40 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 text-left">Class</th>
                <th className="px-4 py-3 text-left hidden sm:table-cell">Teacher</th>
                <th className="px-4 py-3 text-left">Students</th>
                <th className="px-4 py-3 text-left">Avg progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {classes?.map((c) => (
                <tr key={c.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900 dark:text-white">{c.name}</p>
                    <p className="text-xs text-gray-500">{c.subject}</p>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell text-gray-600 dark:text-gray-300">{c.teacher}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300 tabular-nums">{c.students}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden max-w-32">
                        <div className="h-full bg-gradient-to-r from-orange-500 to-pink-600" style={{ width: `${c.avgProgress}%` }} />
                      </div>
                      <span className="text-xs text-gray-500 tabular-nums w-9">{c.avgProgress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Teachers table */}
      <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-3">Teachers</h2>
      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
        {teachersLoading ? (
          <div className="h-40 animate-pulse bg-gray-50 dark:bg-gray-900" />
        ) : teachersError ? (
          <p className="p-5 text-sm text-red-600 dark:text-red-400">Couldn't load teachers.</p>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-gray-50 dark:bg-gray-800/40 text-gray-500 text-xs uppercase tracking-wider">
              <tr>
                <th className="px-4 py-3 text-left">Teacher</th>
                <th className="px-4 py-3 text-left hidden sm:table-cell">Subjects</th>
                <th className="px-4 py-3 text-left">Classes</th>
                <th className="px-4 py-3 text-left">Students</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {teachers?.map((t) => (
                <tr key={t.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900 dark:text-white">{t.name}</p>
                    <p className="text-xs text-gray-500">{t.email}</p>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell text-gray-600 dark:text-gray-300">{t.subjects.join(", ")}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300 tabular-nums">{t.classes}</td>
                  <td className="px-4 py-3 text-gray-600 dark:text-gray-300 tabular-nums">{t.students}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
