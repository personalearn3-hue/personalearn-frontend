import { useState } from "react";
import { Eye, EyeOff, GripVertical } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";

interface ModuleRow {
  id: string;
  title: string;
  published: boolean;
}

const INITIAL: ModuleRow[] = [
  { id: "m1", title: "Introduction to limits", published: true },
  { id: "m2", title: "Derivative rules", published: true },
  { id: "m3", title: "Applications", published: false },
  { id: "m4", title: "Practice set A", published: true },
  { id: "m5", title: "Mid-course quiz", published: false },
];

export function TeacherModules() {
  const [items, setItems] = useState<ModuleRow[]>(INITIAL);
  const [dragId, setDragId] = useState<string | null>(null);

  function onDrop(targetId: string) {
    if (!dragId || dragId === targetId) return;
    const next = [...items];
    const from = next.findIndex((i) => i.id === dragId);
    const to = next.findIndex((i) => i.id === targetId);
    const [moved] = next.splice(from, 1);
    next.splice(to, 0, moved);
    setItems(next);
    setDragId(null);
  }

  function togglePublished(id: string) {
    setItems((rows) =>
      rows.map((r) => (r.id === id ? { ...r, published: !r.published } : r))
    );
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-3xl mx-auto">
      <PageHeader
        title="Modules"
        subtitle="Drag to reorder. Toggle visibility for each module."
      />

      <ul className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 divide-y divide-gray-100 dark:divide-gray-800">
        {items.map((m, idx) => (
          <li
            key={m.id}
            draggable
            onDragStart={() => setDragId(m.id)}
            onDragOver={(e) => e.preventDefault()}
            onDrop={() => onDrop(m.id)}
            className={`flex items-center gap-3 px-5 py-4 ${
              dragId === m.id ? "opacity-50" : ""
            } cursor-move hover:bg-gray-50 dark:hover:bg-gray-800/40`}
          >
            <GripVertical className="h-4 w-4 text-gray-400" />
            <span className="text-xs text-gray-500 w-8">#{idx + 1}</span>
            <span className="flex-1 font-medium text-gray-900 dark:text-white">
              {m.title}
            </span>
            <button
              onClick={() => togglePublished(m.id)}
              className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg transition-colors ${
                m.published
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-500"
              }`}
            >
              {m.published ? (
                <>
                  <Eye className="h-3.5 w-3.5" />
                  Published
                </>
              ) : (
                <>
                  <EyeOff className="h-3.5 w-3.5" />
                  Draft
                </>
              )}
            </button>
            <button className="text-sm text-orange-600 hover:text-pink-600">Preview</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
