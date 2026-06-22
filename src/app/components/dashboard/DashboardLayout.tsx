import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { Bell, ChevronDown, LogOut, Menu, Search, Settings, X, type LucideIcon } from "lucide-react";
import { ROLE_CONFIGS, useRole, type RoleId } from "../../context/RoleContext";
import { RoleSwitcher } from "../RoleSwitcher";

// Roles that have a settings route today (others omit the link to avoid a 404).
const SETTINGS_PATHS: Partial<Record<RoleId, string>> = {
  Parent: "/parent/settings",
  Admin: "/admin/settings",
};

export interface NavItem {
  to: string;
  label: string;
  Icon: LucideIcon;
  end?: boolean;
}

interface Props {
  role: RoleId;
  navItems: NavItem[];
  userName?: string;
}

export function DashboardLayout({ role, navItems, userName = "You" }: Props) {
  const navigate = useNavigate();
  const { setActiveRole, signOut } = useRole();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Keep the session's active role in sync with the dashboard being viewed, so the
  // role switcher highlights correctly even on direct navigation or page refresh.
  useEffect(() => {
    setActiveRole(role);
  }, [role, setActiveRole]);

  function handleSignOut() {
    signOut();
    navigate("/login");
  }

  return (
    <div className="min-h-screen flex bg-gray-50 dark:bg-gray-950">
      {/* Sidebar — desktop */}
      <aside className="hidden lg:flex w-64 flex-col border-r border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
        <SidebarContent role={role} navItems={navItems} />
      </aside>

      {/* Sidebar — mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-white dark:bg-gray-900 flex flex-col">
            <div className="flex items-center justify-between p-4 border-b border-gray-100 dark:border-gray-800">
              <span className="font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
                personaLearn
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 -mr-2 text-gray-500"
                aria-label="Close menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarContent
              role={role}
              navItems={navItems}
              onNavigate={() => setMobileOpen(false)}
            />
          </aside>
        </div>
      )}

      {/* Main column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top nav */}
        <header className="h-16 flex items-center justify-between gap-3 px-4 lg:px-6 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900">
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 -ml-2 text-gray-600 dark:text-gray-300"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="hidden md:flex flex-1 max-w-md relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="search"
              placeholder="Search…"
              className="w-full pl-10 pr-4 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-transparent focus:border-orange-300 focus:bg-white dark:focus:bg-gray-900 text-sm outline-none transition-colors text-gray-900 dark:text-white placeholder:text-gray-400"
            />
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <RoleSwitcher />
            <button
              className="relative p-2 rounded-lg text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-orange-500" />
            </button>
            <div className="pl-3 ml-1 border-l border-gray-200 dark:border-gray-800">
              <UserMenu
                role={role}
                userName={userName}
                settingsPath={SETTINGS_PATHS[role]}
                onSignOut={handleSignOut}
              />
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

function SidebarContent({
  role,
  navItems,
  onNavigate,
}: {
  role: RoleId;
  navItems: NavItem[];
  onNavigate?: () => void;
}) {
  const config = ROLE_CONFIGS[role];

  return (
    <>
      <div className="px-5 h-16 flex items-center border-b border-gray-100 dark:border-gray-800">
        <Link to="/" className="text-xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
          personaLearn
        </Link>
      </div>

      <div className="px-3 pt-4 pb-2">
        <div
          className={`flex items-center gap-2 rounded-lg px-3 py-2 bg-gradient-to-r ${config.gradient} text-white`}
        >
          <config.Icon className="h-4 w-4" />
          <span className="text-sm font-medium">{config.label}</span>
        </div>
      </div>

      <nav className="flex-1 px-3 py-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-300"
                  : "text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white"
              }`
            }
          >
            <item.Icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 border-t border-gray-100 dark:border-gray-800">
        <Link
          to="/"
          onClick={onNavigate}
          className="block px-3 py-2 text-xs text-gray-500 hover:text-orange-600 transition-colors"
        >
          ← Back to home
        </Link>
      </div>
    </>
  );
}

function UserMenu({
  role,
  userName,
  settingsPath,
  onSignOut,
}: {
  role: RoleId;
  userName: string;
  settingsPath?: string;
  onSignOut: () => void;
}) {
  const config = ROLE_CONFIGS[role];
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 rounded-lg p-1 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        <div
          className={`h-8 w-8 rounded-full bg-gradient-to-br ${config.gradient} flex items-center justify-center text-white text-sm font-semibold`}
        >
          {userName.charAt(0)}
        </div>
        <div className="hidden sm:block leading-tight text-left">
          <p className="text-sm font-medium text-gray-900 dark:text-white">{userName}</p>
          <p className="text-xs text-gray-500">{config.label}</p>
        </div>
        <ChevronDown
          className={`h-4 w-4 text-gray-400 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 py-1.5 z-50"
        >
          {settingsPath && (
            <Link
              to={settingsPath}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              <Settings className="h-4 w-4" />
              Settings
            </Link>
          )}
          <button
            role="menuitem"
            onClick={() => {
              setOpen(false);
              onSignOut();
            }}
            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <LogOut className="h-4 w-4" />
            Sign out
          </button>
        </div>
      )}
    </div>
  );
}
