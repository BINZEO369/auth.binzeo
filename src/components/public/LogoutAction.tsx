"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LogoutAction() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function signOut() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
        headers: { Accept: "application/json" },
      });
      if (!response.ok) throw new Error("Sign out could not be confirmed. Please try again.");
      router.replace("/signin?logged_out=1");
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Sign out could not be completed.");
      setLoading(false);
    }
  }

  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={signOut}
        disabled={loading}
        className="rounded-full bg-black px-6 py-3 text-sm font-medium text-white transition hover:bg-black/80 disabled:cursor-wait disabled:opacity-60"
      >
        {loading ? "Signing out…" : "Sign out"}
      </button>
      {error && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}
    </div>
  );
}
