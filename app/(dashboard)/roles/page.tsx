'use client';

import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function RolesPage() {
  const { can, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !can('view-roles')) {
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

  if (!can('view-roles')) {
    return null;
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Roles</h1>
        {can('create-role') && (
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-blue-700">
            Add Role
          </button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Admin</h3>
            <span className="rounded-full bg-purple-100 px-2 py-1 text-xs font-medium text-purple-800 dark:bg-purple-900/30 dark:text-purple-300">
              Full Access
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">All permissions granted</p>
          <div className="mt-4 flex gap-2">
            {can('edit-role') && (
              <button className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400">Edit</button>
            )}
            {can('delete-role') && (
              <button className="text-sm text-red-600 hover:text-red-800 dark:text-red-400">Delete</button>
            )}
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Manager</h3>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300">
              Limited Access
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">User management permissions</p>
          <div className="mt-4 flex gap-2">
            {can('edit-role') && (
              <button className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400">Edit</button>
            )}
            {can('delete-role') && (
              <button className="text-sm text-red-600 hover:text-red-800 dark:text-red-400">Delete</button>
            )}
          </div>
        </div>

        <div className="rounded-xl bg-white p-6 shadow-sm dark:bg-gray-800">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">User</h3>
            <span className="rounded-full bg-gray-100 px-2 py-1 text-xs font-medium text-gray-800 dark:bg-gray-700 dark:text-gray-300">
              Basic Access
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Dashboard access only</p>
          <div className="mt-4 flex gap-2">
            {can('edit-role') && (
              <button className="text-sm text-blue-600 hover:text-blue-800 dark:text-blue-400">Edit</button>
            )}
            {can('delete-role') && (
              <button className="text-sm text-red-600 hover:text-red-800 dark:text-red-400">Delete</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
