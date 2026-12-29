"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { Button } from "@/components/ui/button";

export function UserMenu() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return null;

  if (!session) {
    return (
      <div className="flex gap-3">
        <Link href="/sign-in" className="underline">
          Sign in
        </Link>
        <Link href="/sign-up" className="underline">
          Sign up
        </Link>
      </div>
    );
  }

  async function handleSignOut() {
    await authClient.signOut();
    router.refresh();
  }

  return (
    <div className="flex items-center gap-3 text-sm">
      <span>
        Signed in as <strong>{session.user.email}</strong> ({session.user.role})
      </span>
      <Button variant="outline" size="sm" onClick={handleSignOut}>
        Sign out
      </Button>
    </div>
  );
}
