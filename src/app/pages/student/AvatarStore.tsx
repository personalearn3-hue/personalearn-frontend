import { useState } from "react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { AVATARS } from "../../lib/mockData";

export function StudentAvatarStore() {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-6xl mx-auto">
      <PageHeader
        title="Avatar store"
        subtitle="Browse and pin the avatars you want to learn from."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {AVATARS.map((a) => {
          const isSelected = selected === a.id;
          return (
            <button
              key={a.id}
              onClick={() => setSelected(a.id)}
              className={`text-left rounded-2xl overflow-hidden border transition-all ${
                isSelected
                  ? "border-orange-500 shadow-md"
                  : "border-gray-200 dark:border-gray-800 hover:border-orange-300"
              } bg-white dark:bg-gray-900`}
            >
              <div className={`h-32 bg-gradient-to-br ${a.gradient}`} />
              <div className="p-4">
                <p className="font-semibold text-gray-900 dark:text-white">{a.name}</p>
                <p className="text-sm text-gray-500 mt-1">{a.bio}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {a.subjects.map((s) => (
                    <span
                      key={s}
                      className="text-xs px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-4">
                  <span
                    className={`inline-flex w-full justify-center px-3 py-2 rounded-lg text-sm ${
                      isSelected
                        ? "bg-gradient-to-r from-orange-600 to-pink-600 text-white"
                        : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300"
                    }`}
                  >
                    {isSelected ? "Pinned" : "Pin avatar"}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
