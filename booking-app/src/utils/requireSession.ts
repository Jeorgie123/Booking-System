import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth, type Role } from "@/lib/auth";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
};

async function getSessionUser(): Promise<SessionUser | null> {
  const auth = await getAuth();
  const session = await auth.api.getSession({ headers: await headers() });
  if (!session) return null;

  const { id, name, email, role } = session.user;
  return { id, name, email, role: role ?? "customer" };
}

export async function requireSession(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) redirect("/sign-in");
  return user;
}

export async function requireSessionApi(): Promise<SessionUser | null> {
  return getSessionUser();
}
