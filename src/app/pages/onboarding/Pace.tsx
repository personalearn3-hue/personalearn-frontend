import { Gauge, Snowflake, Zap } from "lucide-react";
import { useOnboarding, type Pace } from "../../context/OnboardingContext";
import { OnboardingNav } from "./OnboardingNav";

const OPTIONS: Array<{
  id: Pace;
  label: string;
  desc: string;
  Icon: typeof Gauge;
}> = [
  { id: "Slow", label: "Slow & steady", desc: "10–15 min per session, lots of recap", Icon: Snowflake },
  { id: "Medium", label: "Balanced", desc: "20–30 min, normal recap frequency", Icon: Gauge },
  { id: "Fast", label: "Fast track", desc: "40+ min, light recap, dense delivery", Icon: Zap },
];

export function OnboardingPace() {
  const { state, update } = useOnboarding();

  return (
    <div>
      <header className="mb-8">
        <p className="text-sm font-medium text-orange-600">Step 3</p>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
          How quickly should we move?
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          Picking a slower pace means more practice and recap built in.
        </p>
      </header>

      <div className="space-y-3">
        {OPTIONS.map((opt) => {
          const isSelected = state.pace === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => update({ pace: opt.id })}
              className={`w-full flex items-center gap-4 rounded-2xl border p-5 text-left transition-all ${
                isSelected
                  ? "border-orange-500 bg-orange-50 dark:bg-orange-500/10 shadow-md"
                  : "border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 hover:border-orange-300"
              }`}
            >
              <span
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                  isSelected
                    ? "bg-gradient-to-br from-orange-500 to-pink-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-500"
                }`}
              >
                <opt.Icon className="h-5 w-5" />
              </span>
              <span className="flex-1">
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
        backTo="/onboarding/style"
        nextTo="/onboarding/media"
        nextDisabled={!state.pace}
      />
    </div>
  );
}
