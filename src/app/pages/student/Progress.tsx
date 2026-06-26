import { Flame, Lock, Trophy } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { ProgressBar } from "../../components/student/ProgressBar";
import { BADGES, COURSES } from "../../lib/mockData";

export function StudentProgress() {
  const enrolled = COURSES.filter((c) => c.enrolled);
  const avgCompletion = Math.round(
    enrolled.reduce((sum, c) => sum + c.progress, 0) / (enrolled.length || 1)
  );

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl mx-auto">
      <PageHeader
        title="Your progress"
        subtitle="Achievements, streaks, and where you've been improving."
      />

      <div className="grid sm:grid-cols-3 gap-3 mb-8">
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <p className="text-sm text-gray-500">Overall completion</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{avgCompletion}%</p>
          <ProgressBar value={avgCompletion} showPercent={false} />
        </div>
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <p className="text-sm text-gray-500">Current streak</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1 inline-flex items-center gap-2">
            <Flame className="h-6 w-6 text-orange-500" /> 7 days
          </p>
          <p className="text-xs text-gray-500 mt-2">Longest: 14 days</p>
        </div>
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5">
          <p className="text-sm text-gray-500">Badges</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1 inline-flex items-center gap-2">
            <Trophy className="h-6 w-6 text-yellow-500" />
            {BADGES.filter((b) => b.unlocked).length} / {BADGES.length}
          </p>
        </div>
      </div>

      <section className="mb-8">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">By course</h2>
        <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800">
          {enrolled.map((c) => (
            <div key={c.id} className="px-5 py-4 flex items-center gap-4">
              <div className="flex-1 min-w-0">
                <p className="text-xs text-orange-600">{c.subject}</p>
                <p className="font-medium text-gray-900 dark:text-white truncate">{c.title}</p>
              </div>
              <div className="w-40">
                <ProgressBar value={c.progress} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Badges</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {BADGES.map((b) => (
            <div
              key={b.id}
              className={`rounded-2xl border p-4 text-center transition-all ${
                b.unlocked
                  ? "border-orange-200 bg-orange-50/40 dark:bg-orange-500/5"
                  : "border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 opacity-70"
              }`}
            >
              <div
                className={`mx-auto h-12 w-12 rounded-full flex items-center justify-center ${
                  b.unlocked
                    ? "bg-gradient-to-br from-orange-500 to-pink-600 text-white"
                    : "bg-gray-200 dark:bg-gray-800 text-gray-400"
                }`}
              >
                {b.unlocked ? <Trophy className="h-5 w-5" /> : <Lock className="h-4 w-4" />}
              </div>
              <p className="text-sm font-medium text-gray-900 dark:text-white mt-2">{b.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{b.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
