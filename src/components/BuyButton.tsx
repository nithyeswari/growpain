"use client";

import { useState } from "react";

type Props = {
  slug: string;
  label: string;
  disabled?: boolean;
};

export default function BuyButton({ slug, label, disabled }: Props) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onClick() {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ slug }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "could not start checkout");
      }
      window.location.href = data.url;
    } catch (e) {
      setError(e instanceof Error ? e.message : "something went wrong");
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        disabled={disabled || loading}
        className="mt-6 w-full sm:w-auto px-8 py-3 bg-moss text-cream font-display tracking-wide text-lg rounded-sm hover:bg-ink transition disabled:opacity-50"
      >
        {loading ? "opening checkout…" : label}
      </button>
      {error && (
        <p className="mt-3 text-sm text-clay italic">
          {error}
          {error.includes("STRIPE_SECRET_KEY") && (
            <>
              {" "}
              — add your key to <code>.env.local</code> and restart{" "}
              <code>npm run dev</code>.
            </>
          )}
        </p>
      )}
    </div>
  );
}
