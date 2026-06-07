import { Construction } from "lucide-react";
import { PageHeader } from "../../components/dashboard/PageHeader";

export function AdminHome() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6 max-w-5xl mx-auto">
      <PageHeader
        title="School admin"
        subtitle="Manage your institution, teachers, and students."
      />
      <div className="rounded-2xl border border-dashed border-gray-300 dark:border-gray-700 p-16 text-center">
        <Construction className="mx-auto h-8 w-8 text-orange-500 mb-3" />
        <p className="text-gray-600 dark:text-gray-400">
          The admin dashboard lands in Milestone 7. Routing is in place so you can navigate here.
        </p>
      </div>
    </div>
  );
}
