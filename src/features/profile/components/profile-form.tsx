"use client";

import { useActionState } from "react";
import {
  updateProfileAction,
  type ProfileState,
} from "../actions";

type ProfileFormProps = {
  displayName: string;
  email: string;
};

const initialState: ProfileState = {};

export function ProfileForm({
  displayName,
  email,
}: ProfileFormProps) {
  const [state, formAction, pending] = useActionState(
    updateProfileAction,
    initialState
  );

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <label
          htmlFor="displayName"
          className="mb-2 block text-sm font-medium"
        >
          Display name
        </label>

        <input
          id="displayName"
          name="displayName"
          type="text"
          defaultValue={displayName}
          required
          minLength={2}
          maxLength={50}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium"
        >
          Email address
        </label>

        <input
          id="email"
          type="email"
          value={email}
          disabled
          className="w-full rounded-md border bg-gray-100 px-3 py-2 text-gray-500"
        />

        <p className="mt-1 text-xs text-gray-500">
          Email address changes are managed separately through account security settings.
        </p>
      </div>

      {state.error && (
        <p className="text-sm text-red-600">{state.error}</p>
      )}

      {state.success && (
        <p className="text-sm text-green-600">{state.success}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="rounded-md bg-black px-5 py-2 text-white disabled:opacity-50"
      >
        {pending ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}