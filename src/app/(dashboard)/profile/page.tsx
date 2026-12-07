import { redirect } from "next/navigation";
import Link from "next/link";

import { createClient } from "@/lib/supabase/server";
import { logoutAction } from "@/features/auth/actions";
import { ProfileForm } from "@/features/profile/components/profile-form";

export default async function ProfilePage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("display_name, avatar_url")
    .eq("id", user.id)
    .single();

  if (error || !profile) {
    console.error("Profile query failed", {
      userId: user.id,
      code: error?.code,
      message: error?.message,
      details: error?.details,
      hint: error?.hint,
    });
    throw new Error(`Unable to load profile for user ${user.id}.`);
  }

  return (
    <main className="mx-auto max-w-2xl p-8">
      <div className="mb-8">
        <Link
          href="/dashboard"
          className="text-sm text-gray-500 hover:underline"
        >
          ← Back to dashboard
        </Link>

        <h1 className="mt-6 text-3xl font-bold">Your profile</h1>

        <p className="mt-2 text-gray-500">
          Manage your personal account information.
        </p>
      </div>

      <section className="rounded-lg border p-6">
        <h2 className="mb-6 text-xl font-semibold">
          Account information
        </h2>

        <ProfileForm
          displayName={profile.display_name ?? ""}
          email={user.email ?? ""}
        />
      </section>

      <section className="mt-8 rounded-lg border border-red-200 p-6">
        <h2 className="text-lg font-semibold">Account</h2>

        <p className="mt-2 text-sm text-gray-500">
          Sign out of your GoodTimes account.
        </p>

        <form action={logoutAction} className="mt-4">
          <button
            type="submit"
            className="rounded-md border border-red-300 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
          >
            Sign out
          </button>
        </form>
      </section>
    </main>
  );
}