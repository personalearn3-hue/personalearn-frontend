import { Check, X } from "lucide-react";

interface Option {
  id: string;
  label: string;
}

interface Props {
  questionNumber: number;
  total: number;
  prompt: string;
  options: Option[];
  selectedId: string | null;
  correctId?: string;
  onSelect: (id: string) => void;
  reveal?: boolean;
}

export function QuizCard({
  questionNumber,
  total,
  prompt,
  options,
  selectedId,
  correctId,
  onSelect,
  reveal = false,
}: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs uppercase tracking-wider text-gray-500">
          Question {questionNumber} of {total}
        </span>
        <span className="text-xs text-gray-500">2 marks</span>
      </div>
      <h2 className="text-lg sm:text-xl font-semibold text-gray-900 dark:text-white mb-5">
        {prompt}
      </h2>

      <div className="space-y-2.5">
        {options.map((opt) => {
          const isSelected = selectedId === opt.id;
          const isCorrect = reveal && correctId === opt.id;
          const isWrong = reveal && isSelected && correctId !== opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => !reveal && onSelect(opt.id)}
              disabled={reveal}
              className={`w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                isCorrect
                  ? "border-green-500 bg-green-50 dark:bg-green-500/10"
                  : isWrong
                    ? "border-red-500 bg-red-50 dark:bg-red-500/10"
                    : isSelected
                      ? "border-orange-500 bg-orange-50 dark:bg-orange-500/10"
                      : "border-gray-200 dark:border-gray-700 hover:border-orange-300"
              }`}
            >
              <span className="text-gray-900 dark:text-white">{opt.label}</span>
              {isCorrect && <Check className="h-4 w-4 text-green-600" />}
              {isWrong && <X className="h-4 w-4 text-red-600" />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
