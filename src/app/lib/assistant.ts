import type { AssistantTopic } from "../context/AssistantContext";

// Mock "brain" for the in-course assistant.
//
// Backend (M9): replace `generateAssistantReply` with a call to the chatbot API (Claude).
// The on-topic constraint becomes a system prompt that pins the model to the active course /
// module — e.g. "You are <avatar>, tutoring this student through <course>. Only answer
// questions about this material; if they go off topic, gently steer them back." The
// `isOffTopic` heuristic below mimics that guardrail so the behaviour is visible in the demo.

const OFF_TOPIC_MARKERS = [
  "weather", "football", "soccer", "movie", "netflix", "instagram", "tiktok", "gaming",
  "crypto", "bitcoin", "celebrity", "politics", "election", "dating", "recipe", "lottery",
  "stock", "gossip", "meme", "vacation",
];

const LEARNING_MARKERS = [
  "explain", "why", "how", "what", "example", "help", "understand", "confused", "stuck",
  "solve", "define", "difference", "prove", "derive", "calculate", "mean", "step", "practice",
  "revise", "summary", "summarise", "summarize",
];

export interface AssistantReply {
  text: string;
  redirected: boolean;
}

function topicLabel(topic: AssistantTopic | null): string {
  if (!topic) return "your studies";
  return topic.moduleTitle ? `${topic.courseTitle} — ${topic.moduleTitle}` : topic.courseTitle;
}

/** Lightweight on-topic check standing in for the backend system-prompt guardrail. */
export function isOffTopic(message: string, topic: AssistantTopic | null): boolean {
  const text = message.toLowerCase();

  // References to the current subject / course title count as on topic.
  if (topic) {
    const subjectWords = `${topic.subject} ${topic.courseTitle}`
      .toLowerCase()
      .split(/\W+/)
      .filter((w) => w.length > 3);
    if (subjectWords.some((w) => text.includes(w))) return false;
  }

  // Generic learning intent is on topic.
  if (LEARNING_MARKERS.some((w) => text.includes(w))) return false;

  // Otherwise flag obvious off-topic chatter.
  return OFF_TOPIC_MARKERS.some((w) => text.includes(w));
}

export function generateAssistantReply(message: string, topic: AssistantTopic | null): AssistantReply {
  if (isOffTopic(message, topic)) {
    return {
      redirected: true,
      text: `Let's keep our focus on ${topicLabel(topic)} 🙂 — that's what I'm here to help you with. Which part would you like me to break down?`,
    };
  }

  const subject = topic?.subject ?? "this topic";
  return {
    redirected: false,
    text: `Good question. In ${subject}, I'd start from the smallest step you're confident about and build up from there. Want me to walk through a worked example from ${topicLabel(topic)}?`,
  };
}

export function assistantGreeting(topic: AssistantTopic | null): string {
  if (topic?.moduleTitle) {
    return `Working through “${topic.moduleTitle}”? I can explain anything here, give you an example, or quiz you on it.`;
  }
  if (topic) {
    return `I'm your assistant for ${topic.courseTitle}. Ask me anything as you go through the material.`;
  }
  return `Hi Persona 👋 Open a course and I'll help you understand the material, give examples, or test you on it.`;
}
