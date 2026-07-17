"use client";
import { useSession } from "next-auth/react";

/** Typed wrapper over next-auth's useSession with convenience role checks. */
export function useAuthSession() {
  const { data: session, status } = useSession();
  const role = session?.user?.role;

  return {
    session,
    status,
    isAuthenticated: status === "authenticated",
    isAdmin: role === "admin" || role === "superadmin" || role === "editor",
    isClient: role === "client",
  };
}
