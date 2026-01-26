'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { api } from '@/lib/api';
import { Role, Permission } from '@/lib/types';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

interface RoleFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  role?: Role | null;
  onSuccess: () => void;
}

export function RoleFormDialog({ open, onOpenChange, role, onSuccess }: RoleFormDialogProps) {
  const [name, setName] = useState('');
  const [selectedPermissions, setSelectedPermissions] = useState<string[]>([]);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoadingPermissions, setIsLoadingPermissions] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isEditing = !!role;

  useEffect(() => {
    if (open) {
      // Fetch available permissions
      setIsLoadingPermissions(true);
      api.getPermissions()
        .then((response) => {
          setPermissions(response.data);
        })
        .catch((err) => {
          console.error('Failed to fetch permissions:', err);
        })
        .finally(() => {
          setIsLoadingPermissions(false);
        });

      // Populate form if editing
      if (role) {
        setName(role.name);
        setSelectedPermissions(role.permissions.map((p) => p.name));
      } else {
        setName('');
        setSelectedPermissions([]);
      }
      setError(null);
    }
  }, [open, role]);

  const handlePermissionToggle = (permissionName: string) => {
    setSelectedPermissions((prev) =>
      prev.includes(permissionName)
        ? prev.filter((p) => p !== permissionName)
        : [...prev, permissionName]
    );
  };

  const handleSelectAll = () => {
    if (selectedPermissions.length === permissions.length) {
      setSelectedPermissions([]);
    } else {
      setSelectedPermissions(permissions.map((p) => p.name));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (isEditing && role) {
        await api.updateRole(role.id, {
          name,
          permissions: selectedPermissions,
        });
      } else {
        await api.createRole({
          name,
          permissions: selectedPermissions,
        });
      }
      toast.success(isEditing ? 'Role updated successfully' : 'Role created successfully');
      onSuccess();
      onOpenChange(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  // Group permissions by prefix for better organization
  const groupedPermissions = permissions.reduce((acc, permission) => {
    const parts = permission.name.split('-');
    const group = parts.length > 1 ? parts[parts.length - 1] : 'other';
    if (!acc[group]) {
      acc[group] = [];
    }
    acc[group].push(permission);
    return acc;
  }, {} as Record<string, Permission[]>);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] max-h-[80vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{isEditing ? 'Edit Role' : 'Create Role'}</DialogTitle>
            <DialogDescription>
              {isEditing
                ? 'Update role details and permission assignments.'
                : 'Add a new role with specific permissions.'}
            </DialogDescription>
          </DialogHeader>

          <div className="grid gap-4 py-4">
            {error && (
              <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">
                {error}
              </div>
            )}

            <div className="grid gap-2">
              <Label htmlFor="name">Role Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="manager"
                required
              />
            </div>

            <div className="grid gap-2">
              <div className="flex items-center justify-between">
                <Label>Permissions</Label>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={handleSelectAll}
                  disabled={isLoadingPermissions}
                >
                  {selectedPermissions.length === permissions.length
                    ? 'Deselect All'
                    : 'Select All'}
                </Button>
              </div>
              
              {isLoadingPermissions ? (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Loading permissions...
                </div>
              ) : (
                <div className="grid gap-4 max-h-[300px] overflow-y-auto rounded-md border p-4">
                  {Object.entries(groupedPermissions).map(([group, perms]) => (
                    <div key={group}>
                      <h4 className="mb-2 text-sm font-semibold capitalize text-muted-foreground">
                        {group}
                      </h4>
                      <div className="grid gap-2">
                        {perms.map((permission) => (
                          <div key={permission.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={`permission-${permission.id}`}
                              checked={selectedPermissions.includes(permission.name)}
                              onCheckedChange={() => handlePermissionToggle(permission.name)}
                            />
                            <label
                              htmlFor={`permission-${permission.id}`}
                              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                            >
                              {permission.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isEditing ? 'Save Changes' : 'Create Role'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
