import Link from 'next/link';

export default function UnauthorizedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 dark:bg-gray-900">
      <div className="text-center">
        <div className="mb-4 text-6xl">🚫</div>
        <h1 className="mb-2 text-4xl font-bold text-gray-900 dark:text-white">403</h1>
        <h2 className="mb-4 text-2xl font-semibold text-gray-700 dark:text-gray-300">Access Denied</h2>
        <p className="mb-8 text-gray-600 dark:text-gray-400">
          You don&apos;t have permission to access this page.
        </p>
        <Link
          href="/dashboard"
          className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white transition-colors hover:bg-blue-700"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}
