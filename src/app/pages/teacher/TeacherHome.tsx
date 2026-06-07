import { Activity, BookOpenCheck, GraduationCap, Users } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { AnalyticsChart } from "../../components/teacher/AnalyticsChart";

const WEEKLY = [
  { label: "Mon", value: 45 },
  { label: "Tue", value: 52 },
  { label: "Wed", value: 38 },
  { label: "Thu", value: 65 },
  { label: "Fri", value: 70 },
  { label: "Sat", value: 30 },
  { label: "Sun", value: 22 },
];

const ACTIVITY = [
  { who: "Ada O.", what: "completed Module 3 of Calculus", when: "2m ago" },
  { who: "Tomi A.", what: "scored 92% on Physics quiz 2", when: "18m ago" },
  { who: "Ife K.", what: "asked a question in chat", when: "1h ago" },
  { who: "Nene U.", what: "enrolled in Organic Chemistry", when: "3h ago" },
  { who: "Sade L.", what: "completed Calculus capstone", when: "5h ago" },
];

const STATS = [
  { label: "Active classes", value: "4", Icon: Users },
  { label: "Students", value: "127", Icon: GraduationCap },
  { label: "Modules published", value: "32", Icon: BookOpenCheck },
  { label: "Live engagement", value: "76%", Icon: Activity },
];

export function TeacherHome() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
      <PageHeader
        title="Good morning, Mr Okoye"
        subtitle="Your classes have been busy this week."
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
        {STATS.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5"
          >
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white mb-3">
              <s.Icon className="h-4 w-4" />
            </div>
            <p className="text-xs text-gray-500">{s.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-0.5">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_360px] gap-6">
        <AnalyticsChart
          type="bar"
          title="Weekly student activity (lessons watched)"
          data={WEEKLY}
          color="#a855f7"
        />

        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <p className="text-sm font-medium text-gray-900 dark:text-white mb-4">Recent activity</p>
          <ul className="space-y-3">
            {ACTIVITY.map((a, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 text-white text-xs flex items-center justify-center shrink-0">
                  {a.who.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-900 dark:text-white">
                    <span className="font-medium">{a.who}</span> {a.what}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{a.when}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
