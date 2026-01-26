'use client';

import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Plus, Pencil, Trash2, Shield } from 'lucide-react';
import { api } from '@/lib/api';
import { Role } from '@/lib/types';
import { RoleFormDialog } from '@/components/role-form-dialog';
import { toast } from 'sonner';
import { DeleteConfirmDialog } from '@/components/delete-confirm-dialog';

export default function RolesPage() {
  const { can, isLoading: authLoading } = useAuth();
  const router = useRouter();
  
  const [roles, setRoles] = useState<Role[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Dialog states
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchRoles = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await api.getRoles();
      setRoles(response.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load roles');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!authLoading && !can('view-roles')) {
      router.push('/unauthorized');
    }
  }, [authLoading, can, router]);

  useEffect(() => {
    if (!authLoading && can('view-roles')) {
      fetchRoles();
    }
  }, [authLoading, can, fetchRoles]);

  const handleCreate = () => {
    setSelectedRole(null);
    setFormDialogOpen(true);
  };

  const handleEdit = (role: Role) => {
    setSelectedRole(role);
    setFormDialogOpen(true);
  };

  const handleDeleteClick = (role: Role) => {
    setSelectedRole(role);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedRole) return;
    
    setIsDeleting(true);
    try {
      await api.deleteRole(selectedRole.id);
      setDeleteDialogOpen(false);
      toast.success('Role deleted successfully');
      fetchRoles();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete role');
    } finally {
      setIsDeleting(false);
    }
  };

  const getAccessLevel = (role: Role): { label: string; variant: 'default' | 'secondary' | 'outline' } => {
    const permCount = role.permissions.length;
    if (permCount >= 10) return { label: 'Full Access', variant: 'default' };
    if (permCount >= 5) return { label: 'Limited Access', variant: 'secondary' };
    return { label: 'Basic Access', variant: 'outline' };
  };

  if (authLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!can('view-roles')) {
    return null;
  }

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Roles</h1>
        {can('create-role') && (
          <Button onClick={handleCreate}>
            <Plus className="mr-2 h-4 w-4" />
            Add Role
          </Button>
        )}
      </div>

      {error && (
        <div className="mb-4 rounded-md bg-destructive/15 p-4 text-destructive">
          {error}
          <Button
            variant="link"
            className="ml-2 text-destructive underline"
            onClick={fetchRoles}
          >
            Retry
          </Button>
        </div>
      )}

      {isLoading ? (
        <div className="flex h-64 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </div>
      ) : roles.length === 0 ? (
        <div className="flex h-64 items-center justify-center text-muted-foreground">
          No roles found
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {roles.map((role) => {
            const accessLevel = getAccessLevel(role);
            return (
              <Card key={role.id} className="transition-shadow hover:shadow-lg">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Shield className="h-5 w-5 text-primary" />
                      <CardTitle className="text-lg">{role.name}</CardTitle>
                    </div>
                    <Badge variant={accessLevel.variant}>{accessLevel.label}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="mb-4">
                    {role.permissions.length} permission{role.permissions.length !== 1 ? 's' : ''} assigned
                  </CardDescription>
                  <div className="flex gap-2">
                    {can('edit-role') && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleEdit(role)}
                      >
                        <Pencil className="mr-2 h-3 w-3" />
                        Edit
                      </Button>
                    )}
                    {can('delete-role') && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDeleteClick(role)}
                      >
                        <Trash2 className="mr-2 h-3 w-3" />
                        Delete
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <RoleFormDialog
        open={formDialogOpen}
        onOpenChange={setFormDialogOpen}
        role={selectedRole}
        onSuccess={fetchRoles}
      />

      <DeleteConfirmDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        title="Delete Role"
        description={`Are you sure you want to delete the "${selectedRole?.name}" role? Users with this role will lose associated permissions.`}
        isLoading={isDeleting}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
