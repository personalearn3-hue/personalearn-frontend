import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Clock } from "lucide-react";
import { QuizCard } from "../../components/student/QuizCard";
import { SAMPLE_QUIZ } from "../../lib/mockData";

const TIME_PER_QUIZ_SEC = 5 * 60;

export function StudentQuiz() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUIZ_SEC);

  useEffect(() => {
    if (timeLeft <= 0) return;
    const t = setTimeout(() => setTimeLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft]);

  const q = SAMPLE_QUIZ[index];
  const mm = String(Math.floor(timeLeft / 60)).padStart(2, "0");
  const ss = String(timeLeft % 60).padStart(2, "0");

  function next() {
    if (index < SAMPLE_QUIZ.length - 1) {
      setIndex((i) => i + 1);
    } else {
      navigate("/student/quiz/results", { state: { answers } });
    }
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-sm text-orange-600">Practice quiz</p>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Calculus essentials</h1>
        </div>
        <div className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-orange-50 text-orange-700 text-sm font-medium tabular-nums">
          <Clock className="h-4 w-4" />
          {mm}:{ss}
        </div>
      </div>

      <QuizCard
        questionNumber={index + 1}
        total={SAMPLE_QUIZ.length}
        prompt={q.prompt}
        options={q.options}
        selectedId={answers[q.id] ?? null}
        onSelect={(id) => setAnswers((a) => ({ ...a, [q.id]: id }))}
      />

      <div className="mt-6 flex items-center justify-between">
        <button
          disabled={index === 0}
          onClick={() => setIndex((i) => i - 1)}
          className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 disabled:opacity-40"
        >
          Previous
        </button>
        <button
          disabled={!answers[q.id]}
          onClick={next}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-pink-600 text-white disabled:opacity-50"
        >
          {index === SAMPLE_QUIZ.length - 1 ? "Submit quiz" : "Next question"}
        </button>
      </div>
    </div>
  );
}
