import { Link, useLocation } from "react-router";
import { CheckCircle2, RefreshCw, XCircle } from "lucide-react";
import { SAMPLE_QUIZ } from "../../lib/mockData";

export function StudentQuizResults() {
  const location = useLocation();
  const answers = ((location.state as { answers?: Record<string, string> } | null)?.answers ?? {}) as Record<string, string>;

  const correct = SAMPLE_QUIZ.filter((q) => answers[q.id] === q.correctId).length;
  const total = SAMPLE_QUIZ.length;
  const percent = Math.round((correct / total) * 100);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-3xl mx-auto">
      <div className="rounded-3xl bg-gradient-to-br from-orange-500 via-pink-600 to-purple-600 text-white p-8 mb-8 text-center">
        <p className="text-white/80 text-sm">Practice quiz · Calculus essentials</p>
        <p className="text-5xl sm:text-6xl font-bold mt-2">{percent}%</p>
        <p className="mt-2 text-white/90">
          {correct} of {total} correct
        </p>
      </div>

      <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        AI feedback on your answers
      </h2>

      <div className="space-y-3">
        {SAMPLE_QUIZ.map((q, idx) => {
          const userAnswer = answers[q.id];
          const isCorrect = userAnswer === q.correctId;
          return (
            <div
              key={q.id}
              className={`rounded-2xl border p-5 ${
                isCorrect
                  ? "border-green-200 bg-green-50/50 dark:bg-green-500/5"
                  : "border-red-200 bg-red-50/50 dark:bg-red-500/5"
              }`}
            >
              <div className="flex items-start gap-3">
                {isCorrect ? (
                  <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    Q{idx + 1}. {q.prompt}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">
                    Your answer:{" "}
                    <span className={isCorrect ? "text-green-700" : "text-red-700"}>
                      {q.options.find((o) => o.id === userAnswer)?.label ?? "Not answered"}
                    </span>
                  </p>
                  {!isCorrect && (
                    <p className="text-xs text-gray-500 mt-1">
                      Correct: <span className="text-green-700">{q.options.find((o) => o.id === q.correctId)?.label}</span>
                    </p>
                  )}
                  <div className="mt-3 rounded-lg bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 p-3">
                    <p className="text-xs uppercase tracking-wider text-orange-600 mb-1">
                      Avatar feedback
                    </p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{q.explanation}</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 flex flex-wrap gap-3 justify-center">
        <Link
          to="/student/quiz/demo"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-orange-200 text-orange-700 hover:bg-orange-50"
        >
          <RefreshCw className="h-4 w-4" />
          Retry quiz
        </Link>
        <Link
          to="/student"
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-pink-600 text-white"
        >
          Back to dashboard
        </Link>
      </div>
    </div>
  );
}
