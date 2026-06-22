import { useRef, useState } from "react";
import { Camera, Check } from "lucide-react";
import { PageHeader } from "./PageHeader";
import { ROLE_CONFIGS, useRole } from "../../context/RoleContext";

// Shared settings & profile screen (used across roles). Pure UI for now — display name,
// avatar, password, and notification prefs are local state. Wiring to the user-update +
// avatar-upload APIs lands in M11.

interface Props {
  defaultName?: string;
}

const NOTIFICATION_PREFS = [
  { id: "weekly-digest", label: "Weekly progress digest", desc: "A summary email every Monday." },
  { id: "quiz-alerts", label: "Quiz score alerts", desc: "When a score drops below average." },
  { id: "messages", label: "Avatar messages", desc: "Replies and nudges from avatars." },
  { id: "product", label: "Product updates", desc: "New avatars, courses, and features." },
] as const;

export function SettingsProfile({ defaultName = "Your name" }: Props) {
  const { activeRole } = useRole();
  const config = activeRole ? ROLE_CONFIGS[activeRole] : null;
  const fileRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState(defaultName);
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [prefs, setPrefs] = useState<Record<string, boolean>>({
    "weekly-digest": true,
    "quiz-alerts": true,
    messages: true,
    product: false,
  });
  const [saved, setSaved] = useState(false);

  function onPickAvatar(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) setAvatarUrl(URL.createObjectURL(file));
  }

  function save() {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-3xl mx-auto">
      <PageHeader title="Settings" subtitle="Manage your profile, password, and notifications." />

      <div className="space-y-6">
        {/* Profile */}
        <section className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Profile</h2>
          <div className="flex items-center gap-5">
            <button
              onClick={() => fileRef.current?.click()}
              className={`relative h-20 w-20 rounded-full overflow-hidden flex items-center justify-center text-white text-2xl font-semibold bg-gradient-to-br ${
                config?.gradient ?? "from-orange-500 to-pink-600"
              }`}
              aria-label="Upload avatar"
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                name.charAt(0).toUpperCase()
              )}
              <span className="absolute inset-0 bg-black/0 hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
                <Camera className="h-5 w-5" />
              </span>
            </button>
            <input ref={fileRef} type="file" accept="image/*" onChange={onPickAvatar} className="hidden" />
            <div className="flex-1">
              <label className="block text-xs text-gray-500 mb-1">Display name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-500/20 text-gray-900 dark:text-white"
              />
            </div>
          </div>
        </section>

        {/* Password */}
        <section className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Change password</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {["Current password", "New password"].map((label) => (
              <div key={label}>
                <label className="block text-xs text-gray-500 mb-1">{label}</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-3 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-500/20 text-gray-900 dark:text-white"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Notification preferences */}
        <section className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-6">
          <h2 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">Notifications</h2>
          <div className="space-y-1">
            {NOTIFICATION_PREFS.map((p) => {
              const on = prefs[p.id];
              return (
                <div key={p.id} className="flex items-center justify-between py-2.5">
                  <div className="min-w-0 pr-4">
                    <p className="text-sm font-medium text-gray-900 dark:text-white">{p.label}</p>
                    <p className="text-xs text-gray-500">{p.desc}</p>
                  </div>
                  <button
                    onClick={() => setPrefs((s) => ({ ...s, [p.id]: !s[p.id] }))}
                    className={`h-6 w-11 shrink-0 rounded-full transition-colors relative ${
                      on ? "bg-gradient-to-r from-orange-500 to-pink-600" : "bg-gray-300 dark:bg-gray-700"
                    }`}
                    role="switch"
                    aria-checked={on}
                    aria-label={p.label}
                  >
                    <span
                      className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
                        on ? "translate-x-5" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <div className="flex justify-end">
          <button
            onClick={save}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-pink-600 text-white text-sm font-medium hover:shadow-md"
          >
            {saved ? (
              <>
                <Check className="h-4 w-4" /> Saved
              </>
            ) : (
              "Save changes"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
