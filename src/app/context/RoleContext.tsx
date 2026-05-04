import { createContext, useContext, useState, type ReactNode } from "react";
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

// ── Mock session ──────────────────────────────────────────────────────────────
// TODO: Replace with real auth once login is wired up.
// - isLoggedIn drives whether the role switcher appears in the header at all.
// - availableRoles comes from the user's account (chosen during sign-up).
// - defaultRole is the role they were last active as.
//
// To preview the logged-in header locally, flip isLoggedIn to true.
const MOCK_SESSION = {
  isLoggedIn: false,
  availableRoles: ["Teacher", "Parent", "Student"] as RoleId[],
  defaultRole: "Teacher" as RoleId,
};
// ─────────────────────────────────────────────────────────────────────────────

interface RoleContextValue {
  isLoggedIn: boolean;
  activeRole: RoleId | null;
  availableRoles: RoleId[];
  setActiveRole: (role: RoleId) => void;
}

const RoleContext = createContext<RoleContextValue | null>(null);

export function RoleProvider({ children }: { children: ReactNode }) {
  const [activeRole, setActiveRole] = useState<RoleId | null>(
    MOCK_SESSION.isLoggedIn ? MOCK_SESSION.defaultRole : null
  );

  return (
    <RoleContext.Provider
      value={{
        isLoggedIn: MOCK_SESSION.isLoggedIn,
        activeRole,
        availableRoles: MOCK_SESSION.isLoggedIn ? MOCK_SESSION.availableRoles : [],
        setActiveRole,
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
