import { useState } from "react";
import { Check, Pencil, RefreshCcw, Sparkles } from "lucide-react";

interface Props {
  moduleTitle: string;
  initialScript: string;
  onApprove?: () => void;
  onRegenerate?: () => void;
}

export function ScriptReviewCard({
  moduleTitle,
  initialScript,
  onApprove,
  onRegenerate,
}: Props) {
  const [script, setScript] = useState(initialScript);
  const [editing, setEditing] = useState(false);
  const [approved, setApproved] = useState(false);
  const [showDiff, setShowDiff] = useState(false);

  return (
    <div
      className={`rounded-2xl border bg-white dark:bg-gray-900 transition-colors ${
        approved ? "border-green-300" : "border-gray-200 dark:border-gray-800"
      }`}
    >
      <div className="px-5 py-4 flex items-center justify-between border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-orange-500" />
          <p className="font-medium text-gray-900 dark:text-white">{moduleTitle}</p>
        </div>
        {approved && (
          <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">
            Approved
          </span>
        )}
      </div>

      <div className="px-5 py-4">
        {editing ? (
          <textarea
            value={script}
            onChange={(e) => setScript(e.target.value)}
            className="w-full min-h-32 rounded-xl border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 px-3 py-2.5 outline-none focus:border-orange-400 text-sm text-gray-900 dark:text-white"
          />
        ) : (
          <p className="text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line">
            {script}
          </p>
        )}

        {showDiff && (
          <div className="mt-3 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 p-3 text-xs">
            <p className="text-gray-500 mb-1">Compared with previous version</p>
            <p className="text-green-700">+ Added a worked example near the start</p>
            <p className="text-red-700">− Removed long historical aside</p>
          </div>
        )}
      </div>

      <div className="px-5 py-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between bg-gray-50/50 dark:bg-gray-900/40 rounded-b-2xl">
        <button
          onClick={() => setShowDiff((s) => !s)}
          className="text-xs text-gray-500 hover:text-orange-600"
        >
          {showDiff ? "Hide diff" : "Show diff"}
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setEditing((e) => !e);
              if (editing) setApproved(false);
            }}
            className="inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-orange-300 text-gray-700 dark:text-gray-300"
          >
            <Pencil className="h-3.5 w-3.5" />
            {editing ? "Save" : "Edit"}
          </button>
          <button
            onClick={() => onRegenerate?.()}
            className="inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-orange-300 text-gray-700 dark:text-gray-300"
          >
            <RefreshCcw className="h-3.5 w-3.5" />
            Regenerate
          </button>
          <button
            onClick={() => {
              setApproved(true);
              onApprove?.();
            }}
            disabled={approved}
            className="inline-flex items-center gap-1 text-sm px-3 py-1.5 rounded-lg bg-gradient-to-r from-orange-600 to-pink-600 text-white disabled:opacity-60"
          >
            <Check className="h-3.5 w-3.5" />
            Approve
          </button>
        </div>
      </div>
    </div>
  );
}
