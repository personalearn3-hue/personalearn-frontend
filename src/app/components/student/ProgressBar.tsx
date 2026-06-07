interface Props {
  value: number;
  label?: string;
  showPercent?: boolean;
}

export function ProgressBar({ value, label, showPercent = true }: Props) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div>
      {(label || showPercent) && (
        <div className="flex items-center justify-between mb-1.5 text-sm">
          {label && (
            <span className="text-gray-600 dark:text-gray-400">{label}</span>
          )}
          {showPercent && (
            <span className="text-gray-900 dark:text-white font-medium">
              {Math.round(clamped)}%
            </span>
          )}
        </div>
      )}
      <div className="h-2 rounded-full bg-gray-200 dark:bg-gray-800 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-orange-500 to-pink-600 transition-all"
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
