import { Construction } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";

interface Props {
  title: string;
  subtitle?: string;
}

export function ParentPlaceholder({ title, subtitle }: Props) {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto">
      <PageHeader title={title} subtitle={subtitle} />
      <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-16 text-center">
        <Construction className="mx-auto h-8 w-8 text-orange-500 mb-3" />
        <p className="text-gray-600 dark:text-gray-400">
          This screen ships in Milestone 6. The route is wired so the link doesn't 404.
        </p>
      </div>
    </div>
  );
}
