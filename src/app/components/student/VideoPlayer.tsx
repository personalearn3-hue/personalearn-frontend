import { useState } from "react";
import { FileText, Maximize2, Pause, Play, Volume2 } from "lucide-react";

interface Props {
  title: string;
  avatarName: string;
  poster?: string;
  transcript?: string;
}

export function VideoPlayer({ title, avatarName, poster, transcript }: Props) {
  const [playing, setPlaying] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  return (
    <div className="rounded-2xl overflow-hidden bg-gray-900 text-white">
      <div className="relative aspect-video bg-gradient-to-br from-purple-700 via-pink-600 to-orange-500">
        {poster && (
          <img src={poster} alt="" className="absolute inset-0 h-full w-full object-cover opacity-60" />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={() => setPlaying((p) => !p)}
            className="h-16 w-16 rounded-full bg-white/95 hover:bg-white text-gray-900 flex items-center justify-center shadow-xl transition-transform hover:scale-105"
            aria-label={playing ? "Pause" : "Play"}
          >
            {playing ? <Pause className="h-7 w-7" /> : <Play className="h-7 w-7 ml-1" />}
          </button>
        </div>
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-wider text-white/70">Avatar</p>
            <p className="text-base font-semibold">{avatarName}</p>
          </div>
          <span className="rounded-full bg-black/40 backdrop-blur px-3 py-1 text-xs">
            HD
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-gray-950 px-4 py-3 flex items-center gap-3">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="text-white/80 hover:text-white"
          aria-label={playing ? "Pause" : "Play"}
        >
          {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
        </button>
        <div className="flex-1 h-1.5 rounded-full bg-white/20 overflow-hidden">
          <div className={`h-full bg-orange-500 transition-all ${playing ? "w-1/3" : "w-1/6"}`} />
        </div>
        <span className="text-xs text-white/60 tabular-nums">02:14 / 08:30</span>
        <button className="text-white/80 hover:text-white" aria-label="Volume">
          <Volume2 className="h-4 w-4" />
        </button>
        <button
          onClick={() => setShowTranscript((s) => !s)}
          className={`p-1.5 rounded ${showTranscript ? "text-orange-400" : "text-white/80 hover:text-white"}`}
          aria-label="Transcript"
        >
          <FileText className="h-4 w-4" />
        </button>
        <button className="text-white/80 hover:text-white" aria-label="Fullscreen">
          <Maximize2 className="h-4 w-4" />
        </button>
      </div>

      {showTranscript && (
        <div className="bg-gray-900 px-4 py-3 max-h-48 overflow-y-auto text-sm text-white/80 border-t border-white/10">
          <p className="font-medium text-white mb-2">Transcript — {title}</p>
          <p>
            {transcript ??
              "Hi, I'm your avatar instructor. In this lesson we'll explore the core concepts step by step, with practice questions after each section. Let's get going…"}
          </p>
        </div>
      )}
    </div>
  );
}
