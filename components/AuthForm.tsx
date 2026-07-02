"use client";

import { useState } from "react";
import Link from "next/link";

export default function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [role, setRole] = useState<"brand" | "landlord">("brand");
  const [done, setDone] = useState(false);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setDone(true);
  }

  if (done) {
    return (
      <div className="rounded-xl border border-estate bg-estate-light p-8 text-center">
        <div className="font-display text-lg font-semibold text-ink">
          {mode === "signup" ? "Account preview created" : "Preview login"}
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">
          Accounts go live with the platform's database and authentication layer. For now, explore
          the {role} dashboard directly.
        </p>
        <Link
          href={role === "brand" ? "/dashboard/brand" : "/dashboard/landlord"}
          className="btn-primary mt-5"
        >
          Open {role} dashboard
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-xl border border-line bg-card p-6 sm:p-8">
      <div className="grid grid-cols-2 gap-2 rounded-lg bg-paper p-1">
        {(["brand", "landlord"] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            className={`rounded-md px-3 py-2 text-sm font-semibold capitalize transition-colors ${
              role === r ? "bg-estate text-paper" : "text-muted hover:text-ink"
            }`}
          >
            {r === "brand" ? "I'm a brand" : "I'm a landlord"}
          </button>
        ))}
      </div>

      {mode === "signup" && (
        <>
          <label className="mt-5 block text-xs font-semibold text-ink" htmlFor="a-name">
            {role === "brand" ? "Brand or business name" : "Your name or company"}
          </label>
          <input id="a-name" className="field mt-1.5" />
        </>
      )}

      <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="a-email">Email</label>
      <input id="a-email" type="email" className="field mt-1.5" />

      <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="a-pass">Password</label>
      <input id="a-pass" type="password" className="field mt-1.5" />

      <button type="submit" className="btn-primary mt-6 w-full">
        {mode === "signup" ? "Create account" : "Log in"}
      </button>

      <p className="mt-4 text-center text-xs text-muted">
        {mode === "signup" ? (
          <>Already have an account? <Link href="/login" className="font-semibold text-estate hover:underline">Log in</Link></>
        ) : (
          <>New to Acasa? <Link href="/signup" className="font-semibold text-estate hover:underline">Create an account</Link></>
        )}
      </p>
    </form>
  );
}
