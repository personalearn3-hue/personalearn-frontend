import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

// The piece of material the student is currently looking at. Screens publish this so the
// floating assistant can stay contextual ("need help with <module>?") and keep its answers
// pinned to the active course.
export interface AssistantTopic {
  courseId: string;
  courseTitle: string;
  subject: string;
  avatarName: string;
  moduleTitle?: string;
}

interface AssistantContextValue {
  topic: AssistantTopic | null;
  setTopic: (topic: AssistantTopic | null) => void;
}

const AssistantContext = createContext<AssistantContextValue | null>(null);

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [topic, setTopic] = useState<AssistantTopic | null>(null);
  return (
    <AssistantContext.Provider value={{ topic, setTopic }}>
      {children}
    </AssistantContext.Provider>
  );
}

export function useAssistant() {
  const ctx = useContext(AssistantContext);
  if (!ctx) throw new Error("useAssistant must be used inside AssistantProvider");
  return ctx;
}

/**
 * Screens call this to tell the assistant which material is on screen. The topic is cleared
 * on unmount so the assistant falls back to a generic prompt on non-material screens.
 */
export function useSetAssistantTopic(topic: AssistantTopic | null) {
  const { setTopic } = useAssistant();
  // Key off primitive fields so a fresh object each render doesn't re-fire the effect.
  const key = topic ? `${topic.courseId}|${topic.moduleTitle ?? ""}` : "";
  useEffect(() => {
    setTopic(topic);
    return () => setTopic(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, setTopic]);
}
