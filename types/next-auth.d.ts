import type { DefaultSession } from "next-auth";
import type { UserRole } from "@/lib/db/models/user.model";

declare module "next-auth" {
  interface User {
    role?: UserRole;
    clientId?: string;
  }

  interface Session {
    user: {
      role?: UserRole;
      clientId?: string;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: UserRole;
    clientId?: string;
  }
}
