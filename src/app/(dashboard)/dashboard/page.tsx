import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logoutAction } from "@/features/auth/actions";
import Link from "next/link";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <main className="mx-auto max-w-5xl p-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">GoodTimes</h1>
          <p className="mt-2 text-gray-500">
            Welcome, {user.email}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/profile"
            className="rounded-md border px-4 py-2"
          >
            My profile
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="rounded-md border px-4 py-2"
            >
              Log out
            </button>
          </form>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold">Your artists</h2>
        <p className="mt-2 text-gray-500">
          Your artist projects will appear here.
        </p>
      </section>
    </main>
  );
}