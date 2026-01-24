'use client';

import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function UsersPage() {
  const { can, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !can('view-users')) {
      router.push('/unauthorized');
    }
  }, [isLoading, can, router]);

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
      </div>
    );
  }

  if (!can('view-users')) {
    return null;
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Users</h1>
        {can('create-user') && (
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
            Add User
          </button>
        )}
      </div>

      <div className="rounded-xl bg-white shadow-sm dark:bg-gray-800">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Name</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Email</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Roles</th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-500 dark:text-gray-400">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">Admin User</td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">admin@example.com</td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-purple-100 px-2 py-1 text-xs font-medium text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
                    admin
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {can('edit-user') && (
                      <button className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400">Edit</button>
                    )}
                    {can('delete-user') && (
                      <button className="text-sm text-red-600 hover:text-red-800 dark:text-red-400">Delete</button>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">Manager User</td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">manager@example.com</td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300">
                    manager
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {can('edit-user') && (
                      <button className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400">Edit</button>
                    )}
                    {can('delete-user') && (
                      <button className="text-sm text-red-600 hover:text-red-800 dark:text-red-400">Delete</button>
                    )}
                  </div>
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">Regular User</td>
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-400">user@example.com</td>
                <td className="px-6 py-4">
                  <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                    user
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    {can('edit-user') && (
                      <button className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400">Edit</button>
                    )}
                    {can('delete-user') && (
                      <button className="text-sm text-red-600 hover:text-red-800 dark:text-red-400">Delete</button>
                    )}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
