import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { SignupRoleId } from "../lib/auth";

export type LearningStyle = "Visual" | "Auditory" | "Reading" | "Kinaesthetic";
export type Pace = "Slow" | "Medium" | "Fast";
export type MediaPreference = "Video" | "Text" | "Quiz";

export interface OnboardingState {
  role: SignupRoleId | null;
  learningStyle: LearningStyle | null;
  pace: Pace | null;
  media: MediaPreference | null;
  // role-specific
  gradeLevel?: string;
  subjectFocus?: string;
  childName?: string;
  schoolName?: string;
  expertise?: string;
}

interface OnboardingContextValue {
  state: OnboardingState;
  update: (patch: Partial<OnboardingState>) => void;
  reset: () => void;
}

const initial: OnboardingState = {
  role: null,
  learningStyle: null,
  pace: null,
  media: null,
};

const OnboardingContext = createContext<OnboardingContextValue | null>(null);

export function OnboardingProvider({
  children,
  initialState,
}: {
  children: ReactNode;
  initialState?: Partial<OnboardingState>;
}) {
  const [state, setState] = useState<OnboardingState>({
    ...initial,
    ...initialState,
  });

  const value = useMemo<OnboardingContextValue>(
    () => ({
      state,
      update: (patch) => setState((s) => ({ ...s, ...patch })),
      reset: () => setState(initial),
    }),
    [state]
  );

  return (
    <OnboardingContext.Provider value={value}>
      {children}
    </OnboardingContext.Provider>
  );
}

export function useOnboarding() {
  const ctx = useContext(OnboardingContext);
  if (!ctx) throw new Error("useOnboarding must be used inside OnboardingProvider");
  return ctx;
}

export const ONBOARDING_STEPS = [
  { path: "/onboarding", label: "Welcome", end: true },
  { path: "/onboarding/style", label: "Learning style" },
  { path: "/onboarding/pace", label: "Pace" },
  { path: "/onboarding/media", label: "Media" },
  { path: "/onboarding/role", label: "Almost done" },
] as const;
