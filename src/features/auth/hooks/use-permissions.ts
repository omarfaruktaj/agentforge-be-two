"use client";

import { authClient } from "@/lib/auth-client";

const { useSession } = authClient;
import type { Role } from "../permissions/roles";
import type { Permission } from "../permissions/permissions";
import {
  hasPermission as checkPermission,
  hasAnyPermission as checkAnyPermission,
  hasAllPermissions as checkAllPermissions,
  isRoleAtLeast,
} from "../permissions/policies";

export function usePermissions() {
  const { data: session, isPending } = useSession();

  const role = "USER" as Role; // Placeholder
  const permissions = [] as Permission[]; // Placeholder
  // const role = (session?.user?.role ?? "user") as Role;
  // const permissions = (session?.user?.permissions ?? []) as Permission[];
  const isLoading = isPending;
  const isAuthenticated = !!session;

  return {
    role,
    permissions,
    isLoading,
    isAuthenticated,
    hasPermission: (permission: Permission) => checkPermission(role, permission),
    hasAnyPermission: (perms: Permission[]) => checkAnyPermission(role, perms),
    hasAllPermissions: (perms: Permission[]) =>
      checkAllPermissions(role, perms),
    isRoleAtLeast: (requiredRole: Role) => isRoleAtLeast(role, requiredRole),
  };
}
