import type { Role } from "@/lib/auth";
import { AppError } from "@/lib/errors";
import type { SessionUser } from "@/utils/requireSession";

const ROLE_RANK: Record<Role, number> = {
  customer: 0,
  staff: 1,
  admin: 2,
};

export function hasRole(user: SessionUser, minimum: Role): boolean {
  return ROLE_RANK[user.role] >= ROLE_RANK[minimum];
}

export function requireRole(user: SessionUser, minimum: Role): void {
  if (!hasRole(user, minimum)) throw new AppError("Forbidden", 403);
}
