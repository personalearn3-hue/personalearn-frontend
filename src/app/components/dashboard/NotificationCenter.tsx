import { useMemo, useState } from "react";
import { AlertTriangle, Bell, CheckCheck, Info, MessageSquare, TrendingUp } from "lucide-react";
import { PageHeader } from "./PageHeader";
import { useNotifications } from "../../lib/api/hooks";
import type { NotificationItem, NotificationType } from "../../lib/mockData";

// Shared across roles (parent + admin so far). Filter by type + mark-as-read are local UI
// state today; wiring to the notifications endpoint (read receipts, polling) lands in M11.

const TYPE_META: Record<NotificationType, { label: string; Icon: typeof Bell; tint: string }> = {
  progress: { label: "Progress", Icon: TrendingUp, tint: "text-green-600 bg-green-100 dark:bg-green-500/15" },
  alert: { label: "Alerts", Icon: AlertTriangle, tint: "text-amber-600 bg-amber-100 dark:bg-amber-500/15" },
  message: { label: "Messages", Icon: MessageSquare, tint: "text-blue-600 bg-blue-100 dark:bg-blue-500/15" },
  system: { label: "System", Icon: Info, tint: "text-gray-600 bg-gray-100 dark:bg-gray-700/40" },
};

const FILTERS: ("all" | NotificationType)[] = ["all", "progress", "alert", "message", "system"];

interface Props {
  title?: string;
  subtitle?: string;
}

export function NotificationCenter({
  title = "Notifications",
  subtitle = "Stay on top of progress, alerts, and messages.",
}: Props) {
  const { data, loading, error } = useNotifications();
  const [filter, setFilter] = useState<"all" | NotificationType>("all");
  const [readIds, setReadIds] = useState<Set<string>>(new Set());

  const items: NotificationItem[] = useMemo(() => {
    const base = data ?? [];
    return filter === "all" ? base : base.filter((n) => n.type === filter);
  }, [data, filter]);

  function isRead(n: NotificationItem) {
    return n.read || readIds.has(n.id);
  }

  const unreadCount = (data ?? []).filter((n) => !isRead(n)).length;

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-4xl mx-auto">
      <PageHeader
        title={title}
        subtitle={subtitle}
        actions={
          unreadCount > 0 ? (
            <button
              onClick={() => setReadIds(new Set((data ?? []).map((n) => n.id)))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-gray-200 dark:border-gray-700 text-sm hover:border-orange-300"
            >
              <CheckCheck className="h-4 w-4" />
              Mark all read
            </button>
          ) : undefined
        }
      />

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-5">
        {FILTERS.map((f) => {
          const active = filter === f;
          const label = f === "all" ? "All" : TYPE_META[f].label;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3.5 py-1.5 rounded-full text-sm transition-colors ${
                active
                  ? "bg-gradient-to-r from-orange-600 to-pink-600 text-white"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:text-orange-600"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {loading && (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-20 rounded-2xl bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 animate-pulse" />
          ))}
        </div>
      )}

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400">Couldn't load notifications. Please try again.</p>
      )}

      {!loading && !error && items.length === 0 && (
        <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-12 text-center">
          <Bell className="mx-auto h-7 w-7 text-gray-300 mb-2" />
          <p className="text-sm text-gray-500">Nothing here yet.</p>
        </div>
      )}

      <div className="space-y-3">
        {items.map((n) => {
          const meta = TYPE_META[n.type];
          const read = isRead(n);
          return (
            <button
              key={n.id}
              onClick={() => setReadIds((s) => new Set(s).add(n.id))}
              className={`w-full text-left flex items-start gap-4 rounded-2xl border p-4 transition-colors ${
                read
                  ? "border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900"
                  : "border-orange-200 dark:border-orange-500/30 bg-orange-50/50 dark:bg-orange-500/5"
              }`}
            >
              <div className={`h-9 w-9 shrink-0 rounded-xl flex items-center justify-center ${meta.tint}`}>
                <meta.Icon className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-gray-900 dark:text-white truncate">{n.title}</p>
                  {!read && <span className="h-2 w-2 rounded-full bg-orange-500 shrink-0" />}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-0.5">{n.body}</p>
                <p className="text-xs text-gray-400 mt-1">{n.time}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
