import { useState } from "react";
import { Mail, MoreHorizontal, UserPlus } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";

interface Student {
  id: string;
  name: string;
  email: string;
  course: string;
  progress: number;
}

const ROSTER: Student[] = [
  { id: "s1", name: "Persona Test", email: "persona@school.edu", course: "Calculus", progress: 64 },
  { id: "s2", name: "Henrique DelaRosa", email: "tomi@school.edu", course: "Calculus", progress: 82 },
  { id: "s3", name: "Ife Kalu", email: "ife@school.edu", course: "Physics", progress: 28 },
  { id: "s4", name: "Mimi Stewart", email: "nene@school.edu", course: "Chemistry", progress: 12 },
  { id: "s5", name: "Shadai Gabriel", email: "sade@school.edu", course: "Calculus", progress: 100 },
  { id: "s6", name: "Kola Bello", email: "kola@school.edu", course: "Physics", progress: 47 },
];

export function TeacherClasses() {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  function toggle(id: string) {
    setSelected((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl mx-auto">
      <PageHeader
        title="Class management"
        subtitle={`${ROSTER.length} students across 3 courses`}
        actions={
          <>
            <button className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm hover:border-orange-300">
              <UserPlus className="h-4 w-4" />
              Add students
            </button>
            <button
              disabled={selected.size === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-600 to-pink-600 text-white text-sm disabled:opacity-50"
            >
              Assign course ({selected.size})
            </button>
          </>
        }
      />

      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/40 text-gray-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-4 py-3 w-10"></th>
              <th className="px-4 py-3 text-left">Student</th>
              <th className="px-4 py-3 text-left hidden sm:table-cell">Course</th>
              <th className="px-4 py-3 text-left">Progress</th>
              <th className="px-4 py-3 w-10"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {ROSTER.map((s) => (
              <tr key={s.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/40">
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selected.has(s.id)}
                    onChange={() => toggle(s.id)}
                    className="rounded text-orange-500 focus:ring-orange-300"
                  />
                </td>
                <td className="px-4 py-3">
                  <p className="font-medium text-gray-900 dark:text-white">{s.name}</p>
                  <p className="text-xs text-gray-500 inline-flex items-center gap-1">
                    <Mail className="h-3 w-3" />
                    {s.email}
                  </p>
                </td>
                <td className="px-4 py-3 hidden sm:table-cell text-gray-600 dark:text-gray-300">
                  {s.course}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden max-w-32">
                      <div
                        className="h-full bg-gradient-to-r from-orange-500 to-pink-600"
                        style={{ width: `${s.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500 tabular-nums w-9">{s.progress}%</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <button className="text-gray-400 hover:text-gray-700">
                    <MoreHorizontal className="h-4 w-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
