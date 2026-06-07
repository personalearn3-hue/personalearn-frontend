import { useState } from "react";
import { Mic, Send } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";
import { ChatBubble, type ChatRole } from "../../components/student/ChatBubble";

interface Msg {
  id: string;
  role: ChatRole;
  text: string;
  time: string;
}

const SEED: Msg[] = [
  {
    id: "1",
    role: "avatar",
    text: "Hi Persona — I'm Prof. Adetayo. Stuck on anything from today's lesson?",
    time: "Just now",
  },
];

export function StudentChat() {
  const [messages, setMessages] = useState<Msg[]>(SEED);
  const [draft, setDraft] = useState("");
  const [voice, setVoice] = useState(false);

  function send() {
    if (!draft.trim()) return;
    const userMsg: Msg = {
      id: `u-${Date.now()}`,
      role: "user",
      text: draft.trim(),
      time: "Just now",
    };
    setMessages((m) => [...m, userMsg]);
    setDraft("");

    // Mock avatar reply
    setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          id: `a-${Date.now()}`,
          role: "avatar",
          text:
            "Great question — let me walk you through it. The product rule says (uv)' = u'v + uv'. Try applying it to your example and tell me what u' looks like.",
          time: "Just now",
        },
      ]);
    }, 700);
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-3xl mx-auto h-[calc(100vh-4rem)] flex flex-col">
      <PageHeader
        title="Avatar chat"
        subtitle="Ask anything — your avatar remembers your context."
      />

      <div className="flex-1 rounded-2xl border border-gray-200 dark:border-gray-800 
      bg-white dark:bg-gray-900 p-4 overflow-y-auto space-y-4">
        {messages.map((m) => (
          <ChatBubble
            key={m.id}
            role={m.role}
            avatarName="Prof. Adetayo"
            text={m.text}
            timestamp={m.time}
          />
        ))}
      </div>

      <div className="mt-4 flex items-end gap-2">
        <button
          onClick={() => setVoice((v) => !v)}
          className={`h-11 w-11 rounded-xl flex items-center justify-center transition-colors ${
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
            placeholder={voice ? "Listening… (mock)" : "Type a question…"}
            className="w-full pl-4 pr-12 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 text-gray-900 dark:text-white"
          />
          <button
            onClick={send}
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-lg bg-gradient-to-r from-orange-600 to-pink-600 text-white flex items-center justify-center hover:shadow"
            aria-label="Send"
          >
            <Send className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
