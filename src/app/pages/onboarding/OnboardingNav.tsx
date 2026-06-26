import { Link } from "react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface Props {
  backTo?: string;
  nextTo: string;
  nextDisabled?: boolean;
  nextLabel?: string;
  onNext?: () => void;
}

export function OnboardingNav({
  backTo,
  nextTo,
  nextDisabled = false,
  nextLabel = "Continue",
  onNext,
}: Props) {
  return (
    <div className="mt-10 flex items-center justify-between">
      {backTo ? (
        <Link
          to={backTo}
          className="inline-flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 hover:text-orange-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>
      ) : (
        <span />
      )}

      <Link
        to={nextTo}
        onClick={(e) => {
          if (nextDisabled) {
            e.preventDefault();
            return;
          }
          onNext?.();
        }}
        aria-disabled={nextDisabled}
        className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-white transition-all ${
          nextDisabled
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-gradient-to-r from-orange-600 to-pink-600 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
        }`}
      >
        {nextLabel}
        <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );
}
