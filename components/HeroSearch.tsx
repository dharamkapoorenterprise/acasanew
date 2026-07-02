"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { UNIT_TYPES } from "@/lib/data";

export default function HeroSearch() {
  const router = useRouter();
  const [type, setType] = useState("");
  const [area, setArea] = useState("");
  const [from, setFrom] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (type) params.set("type", type);
    if (area) params.set("q", area);
    if (from) params.set("from", from);
    router.push(`/browse${params.toString() ? "?" + params.toString() : ""}`);
  }

  return (
    <form
      onSubmit={submit}
      className="rounded-xl border border-line bg-card p-6"
      aria-label="Search for a space"
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-estate">
        Find a space
      </div>

      <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="hs-area">
        Area or neighbourhood
      </label>
      <input
        id="hs-area"
        className="field mt-1.5"
        placeholder="e.g. Soho, Shoreditch, Chelsea"
        value={area}
        onChange={(e) => setArea(e.target.value)}
      />

      <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="hs-type">
        Type of space
      </label>
      <select id="hs-type" className="field mt-1.5" value={type} onChange={(e) => setType(e.target.value)}>
        <option value="">Any type</option>
        {UNIT_TYPES.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="hs-from">
        Earliest start date
      </label>
      <input
        id="hs-from"
        type="date"
        className="field mt-1.5"
        value={from}
        onChange={(e) => setFrom(e.target.value)}
      />

      <button type="submit" className="btn-primary mt-6 w-full">
        Search available spaces
      </button>
    </form>
  );
}
