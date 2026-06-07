import { FileText, ListChecks, Video } from "lucide-react";
import { useOnboarding, type MediaPreference } from "../../context/OnboardingContext";
import { OnboardingNav } from "./OnboardingNav";

const OPTIONS: Array<{
  id: MediaPreference;
  label: string;
  desc: string;
  Icon: typeof Video;
}> = [
  { id: "Video", label: "Video first", desc: "Avatar lessons with optional transcript", Icon: Video },
  { id: "Text", label: "Text first", desc: "Read first, then watch if you want", Icon: FileText },
  { id: "Quiz", label: "Quiz first", desc: "Learn by attempting and reviewing", Icon: ListChecks },
];

export function OnboardingMedia() {
  const { state, update } = useOnboarding();

  return (
    <div>
      <header className="mb-8">
        <p className="text-sm font-medium text-orange-600">Step 4</p>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
          Which format should lead?
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          We always include all formats — this just sets the default.
        </p>
      </header>

      <div className="grid sm:grid-cols-3 gap-3">
        {OPTIONS.map((opt) => {
          const isSelected = state.media === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => update({ media: opt.id })}
              className={`rounded-2xl border p-5 text-center transition-all ${
                isSelected
                  ? "border-orange-500 bg-orange-50 dark:bg-orange-500/10 shadow-md"
                  : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-orange-300"
              }`}
            >
              <span
                className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl ${
                  isSelected
                    ? "bg-gradient-to-br from-orange-500 to-pink-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-500"
                }`}
              >
                <opt.Icon className="h-6 w-6" />
              </span>
              <span className="block font-semibold text-gray-900 dark:text-white">
                {opt.label}
              </span>
              <span className="block text-sm text-gray-500 dark:text-gray-400 mt-1">
                {opt.desc}
              </span>
            </button>
          );
        })}
      </div>

      <OnboardingNav
        backTo="/onboarding/pace"
        nextTo="/onboarding/role"
        nextDisabled={!state.media}
      />
    </div>
  );
}
