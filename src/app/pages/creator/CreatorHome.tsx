import { DollarSign, Sparkles, UserSquare2, Video } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";

// Placeholder home for the Creator role. The full creator experience (avatar licensing,
// earnings, content studio) is paused — this page exists so the role has its own
// destination instead of rerouting to the teacher dashboard.

const COMING_SOON = [
  { Icon: UserSquare2, title: "Your avatar", blurb: "License your likeness and voice as a teaching avatar." },
  { Icon: Video, title: "Content studio", blurb: "Record and manage the lessons your avatar delivers." },
  { Icon: DollarSign, title: "Earnings", blurb: "Track licensing revenue as learners study with your avatar." },
];

export function CreatorHome() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto">
      <PageHeader
        title="Creator"
        subtitle="Monetize your avatar by licensing it to learners."
      />

      {/* Paused banner */}
      <div className="rounded-2xl border border-orange-200 dark:border-orange-500/30 bg-orange-50/60 dark:bg-orange-500/5 p-8 text-center mb-8">
        <div className="mx-auto h-12 w-12 rounded-2xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center mb-4">
          <Sparkles className="h-6 w-6 text-white" />
        </div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          The Creator experience is coming soon
        </h2>
        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 max-w-md mx-auto">
          We're building the tools for creators to license their avatars and earn from learners.
          This dashboard is a preview — check back shortly.
        </p>
      </div>

      {/* What's coming */}
      <div className="grid sm:grid-cols-3 gap-4">
        {COMING_SOON.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-5 opacity-80"
          >
            <item.Icon className="h-5 w-5 text-orange-500 mb-3" />
            <p className="font-medium text-gray-900 dark:text-white">{item.title}</p>
            <p className="text-sm text-gray-500 mt-1">{item.blurb}</p>
            <span className="inline-block mt-3 text-[11px] px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500">
              Coming soon
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
