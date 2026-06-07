import { PageHeader } from "../../components/dashboard/PageHeader";
import { AnalyticsChart } from "../../components/teacher/AnalyticsChart";

const TREND = [
  { label: "W1", value: 62 },
  { label: "W2", value: 65 },
  { label: "W3", value: 71 },
  { label: "W4", value: 68 },
  { label: "W5", value: 78 },
  { label: "W6", value: 84 },
];

const PER_QUIZ = [
  { label: "Quiz 1", value: 78 },
  { label: "Quiz 2", value: 82 },
  { label: "Quiz 3", value: 64 },
  { label: "Quiz 4", value: 91 },
  { label: "Quiz 5", value: 73 },
];

const STUDENTS = [
  { name: "Persona Test", modules: 12, quizAvg: 88, completion: 64 },
  { name: "Henrique DelaRosa", modules: 18, quizAvg: 91, completion: 82 },
  { name: "Ife Kalu", modules: 5, quizAvg: 62, completion: 28 },
  { name: "Mimi Stewart", modules: 2, quizAvg: 55, completion: 12 },
  { name: "Shadai Gabriel", modules: 24, quizAvg: 96, completion: 100 },
];

export function TeacherAnalytics() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
      <PageHeader
        title="Analytics"
        subtitle="Track engagement and outcomes across your classes."
      />

      <div className="grid lg:grid-cols-2 gap-4 mb-6">
        <AnalyticsChart
          type="line"
          title="Average quiz score trend"
          data={TREND}
          color="#f97316"
        />
        <AnalyticsChart
          type="bar"
          title="Average score by quiz"
          data={PER_QUIZ}
          color="#a855f7"
        />
      </div>

      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-800">
          <p className="font-medium text-gray-900 dark:text-white">Per-student summary</p>
        </div>
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-800/40 text-gray-500 text-xs uppercase tracking-wider">
            <tr>
              <th className="px-5 py-3 text-left">Student</th>
              <th className="px-5 py-3 text-right">Modules done</th>
              <th className="px-5 py-3 text-right">Quiz avg</th>
              <th className="px-5 py-3 text-right">Completion</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
            {STUDENTS.map((s) => (
              <tr key={s.name}>
                <td className="px-5 py-3 font-medium text-gray-900 dark:text-white">{s.name}</td>
                <td className="px-5 py-3 text-right text-gray-700 dark:text-gray-300">{s.modules}</td>
                <td className="px-5 py-3 text-right text-gray-700 dark:text-gray-300">{s.quizAvg}%</td>
                <td className="px-5 py-3 text-right tabular-nums">
                  <span
                    className={`px-2 py-0.5 rounded-full text-xs ${
                      s.completion >= 80
                        ? "bg-green-100 text-green-700"
                        : s.completion >= 40
                          ? "bg-orange-100 text-orange-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {s.completion}%
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
