// Quiz contracts (Tasks 6 & 7: Select Quiz / Quiz Explanation).

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: QuizOption[];
  correctId: string;
  /** Pre-baked explanation. The live AI explanation comes from QuizExplanation. */
  explanation: string;
}

// ── Select Quiz (Task 6) ─────────────────────────────────────────────────────
/** Lightweight summary shown when picking a quiz under a curriculum. */
export interface QuizSummary {
  id: string;
  title: string;
  questionCount: number;
}

// ── Quiz Explanation (Task 7) ────────────────────────────────────────────────
/** AI-generated explanation for a question's answer, fetched on result review. */
export interface QuizExplanation {
  questionId: string;
  explanation: string;
}
