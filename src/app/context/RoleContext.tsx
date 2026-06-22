import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { useNavigate } from "react-router";
import { GraduationCap, Users, Heart, Shield, Sparkles, type LucideIcon } from "lucide-react";

export type RoleId = "Student" | "Teacher" | "Parent" | "Admin" | "Creator";

export interface RoleConfig {
  id: RoleId;
  label: string;
  Icon: LucideIcon;
  gradient: string;
}

export const ROLE_CONFIGS: Record<RoleId, RoleConfig> = {
  Student: {
    id: "Student",
    label: "Student",
    Icon: GraduationCap,
    gradient: "from-blue-500 to-cyan-500",
  },
  Teacher: {
    id: "Teacher",
    label: "Teacher",
    Icon: Users,
    gradient: "from-purple-500 to-pink-500",
  },
  Parent: {
    id: "Parent",
    label: "Parent",
    Icon: Heart,
    gradient: "from-pink-500 to-red-500",
  },
  Admin: {
    id: "Admin",
    label: "Admin",
    Icon: Shield,
    gradient: "from-green-500 to-emerald-500",
  },
  Creator: {
    id: "Creator",
    label: "Creator",
    Icon: Sparkles,
    gradient: "from-orange-500 to-yellow-500",
  },
};

// Each role's dashboard home. Single source of truth — Login and onboarding import this.
// Creator shares the teacher dashboard until a dedicated creator dashboard ships.
export const ROLE_DESTINATIONS: Record<RoleId, string> = {
  Student: "/student",
  Teacher: "/teacher",
  Parent: "/parent",
  Admin: "/admin",
  Creator: "/teacher",
};

// ── Session ───────────────────────────────────────────────────────────────────
// Persisted to localStorage so the active/available roles survive the full page
// reloads that happen when navigating between the separate dashboard route trees.
//
// TODO (M8): `signIn` is currently called by the demo Login with a hardcoded role
// set. Once real auth lands, populate `availableRoles` from the authenticated
// user's account instead.
const STORAGE_KEY = "personalearn.session";

interface Session {
  isLoggedIn: boolean;
  availableRoles: RoleId[];
  activeRole: RoleId | null;
}

const EMPTY_SESSION: Session = { isLoggedIn: false, availableRoles: [], activeRole: null };

function loadSession(): Session {
  if (typeof window === "undefined") return EMPTY_SESSION;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_SESSION;
    return { ...EMPTY_SESSION, ...(JSON.parse(raw) as Partial<Session>) };
  } catch {
    return EMPTY_SESSION;
  }
}

function saveSession(session: Session) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    /* ignore quota / private-mode write failures */
  }
}
// ─────────────────────────────────────────────────────────────────────────────

interface RoleContextValue {
  isLoggedIn: boolean;
  activeRole: RoleId | null;
  availableRoles: RoleId[];
  /** Establish a session (called on login). */
  signIn: (roles: RoleId[], activeRole: RoleId) => void;
  /** Clear the session (called on sign-out). */
  signOut: () => void;
  /** Set the active role without navigating — used by dashboards to stay in sync with the URL. */
  setActiveRole: (role: RoleId) => void;
  /** Set the active role AND navigate to that role's dashboard — used by the role switcher. */
  switchRole: (role: RoleId) => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [session, setSession] = useState<Session>(loadSession);

  const commit = useCallback((next: Session) => {
    setSession(next);
    saveSession(next);
  }, []);

  const signIn = useCallback(
    (roles: RoleId[], activeRole: RoleId) => {
      commit({ isLoggedIn: true, availableRoles: roles, activeRole });
    },
    [commit],
  );

  const signOut = useCallback(() => {
    commit(EMPTY_SESSION);
  }, [commit]);

  const setActiveRole = useCallback((role: RoleId) => {
    setSession((prev) => {
      if (prev.activeRole === role) return prev;
      const next = { ...prev, activeRole: role };
      saveSession(next);
      return next;
    });
  }, []);

  const switchRole = useCallback(
    (role: RoleId) => {
      setActiveRole(role);
      navigate(ROLE_DESTINATIONS[role]);
    },
    [setActiveRole, navigate],
  );

  return (
    <RoleContext.Provider
      value={{
        isLoggedIn: session.isLoggedIn,
        activeRole: session.activeRole,
        availableRoles: session.availableRoles,
        signIn,
        signOut,
        setActiveRole,
        switchRole,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
}

export function useRole() {
  const ctx = useContext(RoleContext);
  if (!ctx) throw new Error("useRole must be used inside RoleProvider");
  return ctx;
}
