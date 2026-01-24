'use client';

import { useAuth } from '@/contexts/auth-context';

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div>
      <h1 className="mb-6 text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400">Welcome</h2>
          <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">{user?.name}</p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">{user?.email}</p>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400">Your Roles</h2>
          <div className="mt-2 flex flex-wrap gap-2">
            {user?.roles.map((role) => (
              <span
                key={role}
                className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400">Permissions</h2>
          <p className="mt-2 text-2xl font-bold text-gray-900 dark:text-white">
            {user?.permissions.length || 0}
          </p>
          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">active permissions</p>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
        <h2 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Your Permissions</h2>
        <div className="flex flex-wrap gap-2">
          {user?.permissions.map((permission) => (
            <span
              key={permission}
              className="rounded-lg bg-gray-100 px-3 py-1 text-sm text-gray-700 dark:bg-gray-700 dark:text-gray-300"
            >
              {permission}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
