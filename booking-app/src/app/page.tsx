import { Button } from "@/components/ui/button";
import { UserMenu } from "@/features/auth/components/UserMenu";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold">Court Booking</h1>
      <p className="text-muted-foreground">Book a court in a few clicks.</p>
      <Button>Book a court</Button>
      <UserMenu />
    </main>
  );
}
