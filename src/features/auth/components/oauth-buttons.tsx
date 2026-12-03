import {
  signInWithAppleAction,
  signInWithGoogleAction,
} from "../actions";

export function OAuthButtons() {
  return (
    <div className="space-y-3">
      <form action={signInWithGoogleAction}>
        <button
          type="submit"
          className="w-full rounded-md border p-3 font-medium hover:bg-gray-50"
        >
          Continue with Google
        </button>
      </form>

      <form action={signInWithAppleAction}>
        <button
          type="submit"
          className="w-full rounded-md border p-3 font-medium hover:bg-gray-50"
        >
          Continue with Apple
        </button>
      </form>
    </div>
  );
}