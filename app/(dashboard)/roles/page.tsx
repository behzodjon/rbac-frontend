'use client';

import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Plus, Pencil, Trash2, Shield } from 'lucide-react';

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
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!can('view-roles')) {
    return null;
  }

  const roles = [
    { 
      name: 'Admin', 
      description: 'All permissions granted', 
      badge: 'Full Access',
      badgeVariant: 'default' as const
    },
    { 
      name: 'Manager', 
      description: 'User management permissions', 
      badge: 'Limited Access',
      badgeVariant: 'secondary' as const
    },
    { 
      name: 'User', 
      description: 'Dashboard access only', 
      badge: 'Basic Access',
      badgeVariant: 'outline' as const
    },
  ];

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Roles</h1>
        {can('create-role') && (
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Add Role
          </Button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {roles.map((role) => (
          <Card key={role.name} className="transition-shadow hover:shadow-lg">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">{role.name}</CardTitle>
                </div>
                <Badge variant={role.badgeVariant}>{role.badge}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="mb-4">{role.description}</CardDescription>
              <div className="flex gap-2">
                {can('edit-role') && (
                  <Button variant="outline" size="sm">
                    <Pencil className="mr-2 h-3 w-3" />
                    Edit
                  </Button>
                )}
                {can('delete-role') && (
                  <Button variant="outline" size="sm" className="text-destructive hover:text-destructive">
                    <Trash2 className="mr-2 h-3 w-3" />
                    Delete
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
