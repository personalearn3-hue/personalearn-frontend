import { useRef, useState, type DragEvent } from "react";
import { File, Trash2, Upload } from "lucide-react";

interface Props {
  accept?: string;
  hint?: string;
  onFiles?: (files: File[]) => void;
}

export function FileUploader({ accept = ".pdf,.docx,.pptx", hint, onFiles }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [progress, setProgress] = useState<number>(0);

  function add(newFiles: File[]) {
    setFiles((prev) => [...prev, ...newFiles]);
    onFiles?.(newFiles);
    // Mock upload progress
    setProgress(0);
    const t = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(t);
          return 100;
        }
        return p + 10;
      });
    }, 120);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files?.length) {
      add(Array.from(e.dataTransfer.files));
    }
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={`rounded-2xl border-2 border-dashed p-8 text-center cursor-pointer transition-colors ${
          dragging
            ? "border-orange-500 bg-orange-50 dark:bg-orange-500/10"
            : "border-gray-300 dark:border-gray-700 hover:border-orange-400"
        }`}
      >
        <Upload className="mx-auto h-8 w-8 text-orange-500 mb-3" />
        <p className="font-medium text-gray-900 dark:text-white">
          Drop files here or click to browse
        </p>
        <p className="text-sm text-gray-500 mt-1">
          {hint ?? "PDF, DOCX, PPTX up to 50 MB"}
        </p>
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple
          className="hidden"
          onChange={(e) => e.target.files && add(Array.from(e.target.files))}
        />
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-2">
          {files.map((file, i) => (
            <div
              key={`${file.name}-${i}`}
              className="flex items-center gap-3 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 px-4 py-3"
            >
              <File className="h-4 w-4 text-orange-500" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                  {file.name}
                </p>
                <div className="mt-1 h-1 rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-500 to-pink-600 transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setFiles((f) => f.filter((_, idx) => idx !== i));
                }}
                className="text-gray-400 hover:text-red-500"
                aria-label="Remove"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
