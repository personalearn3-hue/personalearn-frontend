import { Ear, Eye, Hand, BookOpen } from "lucide-react";
import { useOnboarding, type LearningStyle } from "../../context/OnboardingContext";
import { OnboardingNav } from "./OnboardingNav";

const OPTIONS: Array<{
  id: LearningStyle;
  label: string;
  desc: string;
  Icon: typeof Eye;
}> = [
  { id: "Visual", label: "Visual", desc: "Diagrams, charts, animations", Icon: Eye },
  { id: "Auditory", label: "Auditory", desc: "Spoken explanations and discussion", Icon: Ear },
  { id: "Reading", label: "Reading", desc: "Articles, notes, transcripts", Icon: BookOpen },
  { id: "Kinaesthetic", label: "Kinaesthetic", desc: "Hands-on practice and quizzes", Icon: Hand },
];

export function OnboardingLearningStyle() {
  const { state, update } = useOnboarding();

  return (
    <div>
      <header className="mb-8">
        <p className="text-sm font-medium text-orange-600">Step 2</p>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
          How do you learn best?
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          We'll lean into this style first — you can mix later.
        </p>
      </header>

      <div className="grid sm:grid-cols-2 gap-3">
        {OPTIONS.map((opt) => {
          const isSelected = state.learningStyle === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => update({ learningStyle: opt.id })}
              className={`flex items-start gap-4 rounded-2xl border p-5 text-left transition-all ${
                isSelected
                  ? "border-orange-500 bg-orange-50 dark:bg-orange-500/10 shadow-md"
                  : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-orange-300"
              }`}
            >
              <span
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  isSelected
                    ? "bg-gradient-to-br from-orange-500 to-pink-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-500"
                }`}
              >
                <opt.Icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block font-semibold text-gray-900 dark:text-white">
                  {opt.label}
                </span>
                <span className="block text-sm text-gray-500 dark:text-gray-400 mt-0.5">
                  {opt.desc}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <OnboardingNav
        backTo="/onboarding"
        nextTo="/onboarding/pace"
        nextDisabled={!state.learningStyle}
      />
    </div>
  );
}
