import Link from "next/link";
import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";

async function AuthActions() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <>
      <div className="mt-10 flex justify-center gap-4">
        {user ? (
          <Link
            href="/dashboard"
            className="rounded-full bg-violet-500 px-7 py-3 font-semibold transition hover:bg-violet-400"
          >
            Go to dashboard
          </Link>
        ) : (
          <>
            <Link
              href="/login"
              className="rounded-full bg-violet-500 px-7 py-3 font-semibold transition hover:bg-violet-400"
            >
              Sign in
            </Link>

            <Link
              href="/register"
              className="rounded-full border border-zinc-700 px-7 py-3 font-semibold transition hover:bg-zinc-900"
            >
              Get started
            </Link>
          </>
        )}
      </div>

      <p className="mt-12 text-sm text-zinc-600">
        {user ? `Signed in as ${user.email}` : "Built for independent artists."}
      </p>
    </>
  );
}

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-950 px-6 text-white">
      <div className="max-w-2xl text-center">
        <p className="mb-6 text-sm font-medium uppercase tracking-[0.3em] text-zinc-500">
          Independent music, together.
        </p>

        <h1 className="text-6xl font-bold tracking-tight sm:text-8xl">
          GoodTimes<span className="text-violet-400">.</span>
        </h1>

        <p className="mt-6 text-lg leading-8 text-zinc-400">
          Your music. Your artists. Your platform.
          Everything you need to bring your sound to the world.
        </p>

        <Suspense fallback={<p className="mt-10 text-zinc-500">Loading...</p>}>
          <AuthActions />
        </Suspense>
      </div>
    </main>
  );
}