import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { CheckCircle2 } from "lucide-react";
import { useOnboarding } from "../../context/OnboardingContext";
import { ROLE_CONFIGS, ROLE_DESTINATIONS, useRole } from "../../context/RoleContext";
import type { SignupRoleId } from "../../lib/auth";
import { OnboardingNav } from "./OnboardingNav";

export function OnboardingRoleStep() {
  const navigate = useNavigate();
  const location = useLocation();
  const { signIn } = useRole();
  const { state, update } = useOnboarding();

  // Pick up the role passed through from signup/verify-email if present
  useEffect(() => {
    const incoming = (location.state as { role?: SignupRoleId } | null)?.role;
    if (incoming && !state.role) update({ role: incoming });
  }, [location.state, state.role, update]);

  // If we still don't have a role, default to Student so the page is usable
  const role = state.role ?? "Student";
  const config = ROLE_CONFIGS[role];

  function handleFinish() {
    // TODO: Persist onboarding state to the prefs API once Milestone 8/9 lands.
    // A freshly-onboarded user starts with their chosen role; multi-role accounts
    // gain additional roles once real auth lands (M8).
    signIn([role], role);
    navigate(ROLE_DESTINATIONS[role]);
  }

  return (
    <div>
      <header className="mb-8 text-center">
        <p className="text-sm font-medium text-orange-600">Step 5</p>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
          A few {config.label.toLowerCase()}-specific details
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          You can edit these later in Settings.
        </p>
      </header>

      <div className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6 space-y-4">
        <RoleFields role={role} />
      </div>

      {/* Summary */}
      <div className="mt-6 rounded-2xl bg-orange-50 dark:bg-orange-500/5 border border-orange-100 dark:border-orange-500/20 p-4">
        <p className="text-sm font-medium text-orange-900 dark:text-orange-200 mb-2 flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" />
          Your preferences
        </p>
        <ul className="text-sm text-orange-900/80 dark:text-orange-200/80 space-y-1">
          <li>Style: {state.learningStyle ?? "—"}</li>
          <li>Pace: {state.pace ?? "—"}</li>
          <li>Format: {state.media ?? "—"}</li>
        </ul>
      </div>

      <OnboardingNav
        backTo="/onboarding/media"
        nextTo={ROLE_DESTINATIONS[role]}
        nextLabel="Open my dashboard"
        onNext={handleFinish}
      />
    </div>
  );
}

function RoleFields({ role }: { role: SignupRoleId }) {
  const { state, update } = useOnboarding();
  const input =
    "w-full rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-4 py-3 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 text-gray-900 dark:text-white";

  if (role === "Student") {
    return (
      <>
        <Field label="Grade level">
          <input
            className={input}
            placeholder="e.g. SS2 / Year 11"
            value={state.gradeLevel ?? ""}
            onChange={(e) => update({ gradeLevel: e.target.value })}
          />
        </Field>
        <Field label="Subject you most want to improve">
          <input
            className={input}
            placeholder="e.g. Mathematics"
            value={state.subjectFocus ?? ""}
            onChange={(e) => update({ subjectFocus: e.target.value })}
          />
        </Field>
      </>
    );
  }

  if (role === "Teacher") {
    return (
      <>
        <Field label="Subjects you teach">
          <input
            className={input}
            placeholder="e.g. Physics, Further Maths"
            value={state.subjectFocus ?? ""}
            onChange={(e) => update({ subjectFocus: e.target.value })}
          />
        </Field>
        <Field label="School">
          <input
            className={input}
            placeholder="School name"
            value={state.schoolName ?? ""}
            onChange={(e) => update({ schoolName: e.target.value })}
          />
        </Field>
      </>
    );
  }

  if (role === "Parent") {
    return (
      <>
        <Field label="Child's name">
          <input
            className={input}
            placeholder="First name"
            value={state.childName ?? ""}
            onChange={(e) => update({ childName: e.target.value })}
          />
        </Field>
        <Field label="Child's grade level">
          <input
            className={input}
            placeholder="e.g. JSS3"
            value={state.gradeLevel ?? ""}
            onChange={(e) => update({ gradeLevel: e.target.value })}
          />
        </Field>
      </>
    );
  }

  if (role === "Admin") {
    return (
      <Field label="School / institution name">
        <input
          className={input}
          placeholder="Official name"
          value={state.schoolName ?? ""}
          onChange={(e) => update({ schoolName: e.target.value })}
        />
      </Field>
    );
  }

  // Creator
  return (
    <Field label="Your area of expertise">
      <input
        className={input}
        placeholder="e.g. Calculus tutor, Yoruba history"
        value={state.expertise ?? ""}
        onChange={(e) => update({ expertise: e.target.value })}
      />
    </Field>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
        {label}
      </span>
      {children}
    </label>
  );
}
