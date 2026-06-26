import { useState, useRef, useEffect } from "react";
import { ChevronDown } from "lucide-react";
import { useRole, ROLE_CONFIGS } from "../context/RoleContext";

export function RoleSwitcher() {
  const { activeRole, availableRoles, switchRole } = useRole();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const isMultiRole = availableRoles.length > 1;

  useEffect(() => {
    if (!open) return;
    function handleOutsideClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, [open]);

  if (!activeRole) return null;

  const active = ROLE_CONFIGS[activeRole];
  const ActiveIcon = active.Icon;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => isMultiRole && setOpen(!open)}
        className={`flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r ${active.gradient} text-white text-sm transition-all hover:shadow-md ${!isMultiRole ? "cursor-default" : "cursor-pointer"}`}
        aria-haspopup={isMultiRole ? "listbox" : undefined}
        aria-expanded={isMultiRole ? open : undefined}
      >
        <ActiveIcon className="w-3.5 h-3.5" />
        <span>{active.label}</span>
        {isMultiRole && (
          <ChevronDown
            className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
          />
        )}
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute right-0 mt-2 w-44 bg-white dark:bg-gray-900 rounded-xl shadow-xl border border-gray-100 dark:border-gray-800 py-1.5 z-50"
        >
          {availableRoles.map((roleId) => {
            const role = ROLE_CONFIGS[roleId];
            const RoleIcon = role.Icon;
            const isActive = roleId === activeRole;

            return (
              <button
                key={roleId}
                role="option"
                aria-selected={isActive}
                onClick={() => {
                  switchRole(roleId);
                  setOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors hover:bg-gray-50 dark:hover:bg-gray-800 ${
                  isActive
                    ? "text-gray-900 dark:text-white"
                    : "text-gray-600 dark:text-gray-300"
                }`}
              >
                <div
                  className={`w-6 h-6 rounded-full bg-gradient-to-br ${role.gradient} flex items-center justify-center flex-shrink-0`}
                >
                  <RoleIcon className="w-3 h-3 text-white" />
                </div>
                <span>{role.label}</span>
                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-gray-400" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
