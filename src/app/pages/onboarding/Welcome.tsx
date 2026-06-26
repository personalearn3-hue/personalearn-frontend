import { Rocket } from "lucide-react";
import { OnboardingNav } from "./OnboardingNav";

export function OnboardingWelcome() {
  return (
    <div className="text-center">
      <div className="mx-auto h-16 w-16 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-600 flex items-center justify-center text-white mb-6">
        <Rocket className="h-8 w-8" />
      </div>
      <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-3">
        Welcome to personaLearn
      </h1>
      <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
        Four quick questions so we can match you with the right avatars, pace, and format.
        It takes under a minute and you can change everything later.
      </p>

      <div className="mt-10 grid sm:grid-cols-3 gap-3 text-left">
        {[
          { title: "Your style", text: "How you absorb new ideas best" },
          { title: "Your pace", text: "How much we cover each session" },
          { title: "Your format", text: "Video, text, or quizzes first" },
        ].map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4"
          >
            <p className="text-sm font-medium text-gray-900 dark:text-white">{card.title}</p>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{card.text}</p>
          </div>
        ))}
      </div>

      <OnboardingNav nextTo="/onboarding/style" nextLabel="Let's go" />
    </div>
  );
}
