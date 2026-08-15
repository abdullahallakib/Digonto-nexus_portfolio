import "server-only";
import { auth } from "@/auth";

export class UnauthorizedError extends Error {}
export class ForbiddenError extends Error {}

const STAFF_ROLES = ["superadmin", "admin", "editor"] as const;

export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) throw new UnauthorizedError("Sign in required.");
  if (!STAFF_ROLES.includes(session.user.role as (typeof STAFF_ROLES)[number])) {
    throw new ForbiddenError("Admin access required.");
  }
  return session;
}

export async function requireSuperAdmin() {
  const session = await auth();
  if (!session?.user) throw new UnauthorizedError("Sign in required.");
  if (session.user.role !== "superadmin") throw new ForbiddenError("Superadmin access required.");
  return session;
}

export async function requireClient() {
  const session = await auth();
  if (!session?.user) throw new UnauthorizedError("Sign in required.");
  if (session.user.role !== "client") throw new ForbiddenError("Client access required.");
  return session;
}
