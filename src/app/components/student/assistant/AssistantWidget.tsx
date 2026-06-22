import { useEffect, useRef, useState } from "react";
import { Mic, Send, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChatBubble, type ChatRole } from "../ChatBubble";
import { useAssistant } from "../../../context/AssistantContext";
import { generateAssistantReply, assistantGreeting } from "../../../lib/assistant";

interface Msg {
  id: string;
  role: ChatRole;
  text: string;
}

/**
 * Floating, in-course AI assistant. Mounted once per dashboard (see StudentLayout). It stays
 * out of the way as a corner button, nudges the student when they enter new material, and
 * opens a compact chat pop-up. Context comes from `AssistantContext`; the reply logic + the
 * on-topic guardrail live in `lib/assistant.ts`.
 */
export function AssistantWidget() {
  const { topic } = useAssistant();
  const [open, setOpen] = useState(false);
  const [nudge, setNudge] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [draft, setDraft] = useState("");
  const [voice, setVoice] = useState(false);
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const seeded = useRef(false);

  const avatarName = topic?.avatarName ?? "Persona AI";

  // Seed the greeting the first time the panel is opened.
  useEffect(() => {
    if (open && !seeded.current) {
      seeded.current = true;
      setMessages([{ id: "greet", role: "avatar", text: assistantGreeting(topic) }]);
    }
  }, [open, topic]);

  // Nudge the student when they move into new material (only while the panel is closed).
  const topicKey = topic ? `${topic.courseId}|${topic.moduleTitle ?? ""}` : "";
  useEffect(() => {
    if (!topicKey || open) return;
    setNudge(true);
    const t = setTimeout(() => setNudge(false), 9000);
    return () => clearTimeout(t);
  }, [topicKey, open]);

  // Keep the latest message in view.
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, thinking]);

  function send() {
    const text = draft.trim();
    if (!text) return;
    setMessages((m) => [...m, { id: `u-${Date.now()}`, role: "user", text }]);
    setDraft("");
    setThinking(true);
    // Mock latency — swap for the streamed chatbot API in M9.
    setTimeout(() => {
      const reply = generateAssistantReply(text, topic);
      setMessages((m) => [...m, { id: `a-${Date.now()}`, role: "avatar", text: reply.text }]);
      setThinking(false);
    }, 650);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="w-[min(22rem,calc(100vw-2.5rem))] h-[32rem] max-h-[calc(100vh-7rem)] rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-orange-500 to-pink-600 text-white">
              <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="leading-tight min-w-0">
                <p className="text-sm font-semibold truncate">{avatarName}</p>
                <p className="text-[11px] text-white/80 truncate">
                  {topic ? `Helping with ${topic.courseTitle}` : "Your learning assistant"}
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="ml-auto p-1.5 rounded-lg hover:bg-white/20 transition-colors"
                aria-label="Close assistant"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((m) => (
                <ChatBubble key={m.id} role={m.role} avatarName={avatarName} text={m.text} />
              ))}
              {thinking && (
                <div className="flex items-center gap-2 text-xs text-gray-400 pl-11">
                  <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.2s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce [animation-delay:-0.1s]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce" />
                </div>
              )}
            </div>

            {/* Composer */}
            <div className="p-3 border-t border-gray-100 dark:border-gray-800 flex items-end gap-2">
              <button
                onClick={() => setVoice((v) => !v)}
                className={`h-10 w-10 shrink-0 rounded-xl flex items-center justify-center transition-colors ${
                  voice
                    ? "bg-gradient-to-br from-orange-500 to-pink-600 text-white"
                    : "bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-orange-600"
                }`}
                aria-label="Toggle voice"
              >
                <Mic className="h-4 w-4" />
              </button>
              <div className="flex-1 relative">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && send()}
                  placeholder={voice ? "Listening… (mock)" : "Ask about this lesson…"}
                  className="w-full pl-3 pr-11 py-2.5 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 dark:focus:ring-orange-500/20 text-gray-900 dark:text-white"
                />
                <button
                  onClick={send}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 h-7 w-7 rounded-lg bg-gradient-to-r from-orange-600 to-pink-600 text-white flex items-center justify-center hover:shadow"
                  aria-label="Send"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Nudge bubble (closed state) */}
      <AnimatePresence>
        {!open && nudge && (
          <motion.button
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            onClick={() => {
              setOpen(true);
              setNudge(false);
            }}
            className="max-w-[15rem] text-left rounded-2xl rounded-br-md bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 shadow-lg px-4 py-2.5 text-sm text-gray-700 dark:text-gray-200 hover:border-orange-300"
          >
            {topic?.moduleTitle
              ? `Need a hand with “${topic.moduleTitle}”? Ask me anything.`
              : "Got a question on this? I'm right here."}
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating action button */}
      <button
        onClick={() => {
          setOpen((o) => !o);
          setNudge(false);
        }}
        className="relative h-14 w-14 rounded-full bg-gradient-to-br from-orange-500 to-pink-600 text-white shadow-xl flex items-center justify-center hover:shadow-2xl hover:scale-105 transition-all"
        aria-label={open ? "Close assistant" : "Open learning assistant"}
      >
        {!open && nudge && (
          <span className="absolute inset-0 rounded-full bg-orange-400/60 animate-ping" />
        )}
        <span className="relative">
          {open ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
        </span>
      </button>
    </div>
  );
}
