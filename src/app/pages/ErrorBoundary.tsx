import { Link, isRouteErrorResponse, useRouteError } from "react-router";
import { AlertTriangle, Home } from "lucide-react";

// Router-level error element. Catches render/loader errors anywhere in the tree (and 404s
// thrown as responses) so the app degrades to a friendly screen instead of a blank page.
export function ErrorBoundary() {
  const error = useRouteError();

  let heading = "Something went wrong";
  let detail = "An unexpected error occurred. Try again, or head back home.";

  if (isRouteErrorResponse(error)) {
    heading = error.status === 404 ? "Page not found" : `${error.status} ${error.statusText}`;
    detail =
      error.status === 404
        ? "The page you're looking for doesn't exist or has moved."
        : error.data?.message ?? detail;
  } else if (error instanceof Error) {
    detail = error.message;
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gray-50 dark:bg-gray-950">
      <div className="max-w-md text-center">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-orange-100 dark:bg-orange-500/15 flex items-center justify-center mb-5">
          <AlertTriangle className="h-7 w-7 text-orange-500" />
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{heading}</h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">{detail}</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-orange-600 to-pink-600 text-white text-sm font-medium hover:shadow-md"
        >
          <Home className="h-4 w-4" />
          Back to home
        </Link>
      </div>
    </div>
  );
}
