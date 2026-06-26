import { useRef } from "react";
import { Link, Outlet, useLocation } from "react-router";
import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import { OnboardingProvider, ONBOARDING_STEPS } from "../../context/OnboardingContext";
import type { SignupRoleId } from "../../lib/auth";

export function OnboardingLayout() {
  const location = useLocation();
  const initialStateRef = useRef<{ role?: SignupRoleId } | null>(null);
  if (initialStateRef.current === null) {
    const incoming = (location.state as { role?: SignupRoleId } | null) ?? {};
    initialStateRef.current = incoming.role ? { role: incoming.role } : {};
  }

  const currentIndex = Math.max(
    0,
    ONBOARDING_STEPS.findIndex((s) =>
      "end" in s && s.end ? location.pathname === s.path : location.pathname.startsWith(s.path)
    )
  );
  const progress = ((currentIndex + 1) / ONBOARDING_STEPS.length) * 100;

  return (
    <OnboardingProvider initialState={initialStateRef.current}>
      <div className="min-h-screen flex flex-col bg-gradient-to-b from-orange-50/60 via-white to-pink-50/40 dark:from-gray-950 dark:via-gray-950 dark:to-gray-900">
        {/* Top bar */}
        <header className="px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-orange-500" />
            <span className="font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              personaLearn
            </span>
          </Link>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Step {currentIndex + 1} of {ONBOARDING_STEPS.length}
          </span>
        </header>

        {/* Stepper */}
        <div className="px-6">
          <div className="max-w-3xl mx-auto">
            <div className="relative h-1.5 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-orange-500 to-pink-600 rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              />
            </div>
            <div className="mt-3 grid grid-cols-5 text-[11px] sm:text-xs text-center">
              {ONBOARDING_STEPS.map((step, idx) => (
                <span
                  key={step.path}
                  className={
                    idx <= currentIndex
                      ? "text-orange-700 dark:text-orange-300 font-medium"
                      : "text-gray-400 dark:text-gray-600"
                  }
                >
                  {step.label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Step content */}
        <main className="flex-1 px-6 py-10">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="max-w-3xl mx-auto"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </OnboardingProvider>
  );
}
