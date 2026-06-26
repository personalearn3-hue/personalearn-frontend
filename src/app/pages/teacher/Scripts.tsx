import { PageHeader } from "../../components/dashboard/PageHeader";
import { ScriptReviewCard } from "../../components/teacher/ScriptReviewCard";

const SCRIPTS = [
  {
    title: "Module 1 — Introduction to limits",
    script:
      "Welcome to your first calculus session. Today we'll explore what limits really mean, why they matter, and how they set up everything else we'll do in this course. We'll start with a simple example…",
  },
  {
    title: "Module 2 — Derivative rules",
    script:
      "In this module we'll cover the three derivative rules you'll use most: power, product, and chain. Each rule comes with a worked example and three quick practice problems.",
  },
  {
    title: "Module 3 — Applications",
    script:
      "Calculus isn't just abstract — it's the language behind motion, economics, and biology. Today we'll work through three real-world applications: velocity, marginal cost, and population growth.",
  },
];

export function TeacherScripts() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-4xl mx-auto">
      <PageHeader
        title="AI script review"
        subtitle="Review and approve the micro-scripts generated from your curriculum."
      />

      <div className="space-y-4">
        {SCRIPTS.map((s) => (
          <ScriptReviewCard
            key={s.title}
            moduleTitle={s.title}
            initialScript={s.script}
          />
        ))}
      </div>
    </div>
  );
}
