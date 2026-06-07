import { useState } from "react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { FileUploader } from "../../components/teacher/FileUploader";
import { AVATARS } from "../../lib/mockData";

export function TeacherAvatars() {
  const [selected, setSelected] = useState<string>(AVATARS[0].id);

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto">
      <PageHeader
        title="Avatar selection"
        subtitle="Pick the avatar that will deliver your course — or upload your own."
      />

      <section className="mb-8">
        <h2 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
          Prebuilt avatars
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {AVATARS.map((a) => {
            const isSelected = selected === a.id;
            return (
              <button
                key={a.id}
                onClick={() => setSelected(a.id)}
                className={`text-left rounded-2xl overflow-hidden border bg-white dark:bg-gray-900 transition-all ${
                  isSelected
                    ? "border-orange-500 shadow-md ring-2 ring-orange-200"
                    : "border-gray-200 dark:border-gray-800 hover:border-orange-300"
                }`}
              >
                <div className={`h-24 bg-gradient-to-br ${a.gradient}`} />
                <div className="p-4">
                  <p className="font-semibold text-gray-900 dark:text-white">{a.name}</p>
                  <p className="text-xs text-gray-500 mt-0.5">{a.subjects.join(" · ")}</p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
          Upload custom avatar
        </h2>
        <FileUploader
          accept="image/*,video/*"
          hint="MP4 or image up to 100 MB. We'll process the likeness and licensing."
        />
      </section>
    </div>
  );
}
