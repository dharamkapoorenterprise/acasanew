"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { LISTINGS, UNIT_TYPES } from "@/lib/data";
import ListingCard from "./ListingCard";

type SortKey = "price-asc" | "price-desc" | "size-asc" | "size-desc" | "footfall";

export default function BrowseClient() {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get("q") || "");
  const [type, setType] = useState(params.get("type") || "");
  const [from, setFrom] = useState(params.get("from") || "");
  const [maxDay, setMaxDay] = useState("");
  const [minSize, setMinSize] = useState("");
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("price-asc");

  const results = useMemo(() => {
    let out = LISTINGS.filter((l) => {
      if (q) {
        const hay = `${l.title} ${l.area} ${l.city} ${l.address}`.toLowerCase();
        if (!hay.includes(q.toLowerCase())) return false;
      }
      if (type && l.unitType !== type) return false;
      if (from && l.availableTo < from) return false;
      if (maxDay && l.pricePerDay > Number(maxDay)) return false;
      if (minSize && l.sizeSqFt < Number(minSize)) return false;
      if (verifiedOnly && !l.verified) return false;
      return true;
    });

    out = [...out].sort((a, b) => {
      switch (sort) {
        case "price-asc":
          return a.pricePerDay - b.pricePerDay;
        case "price-desc":
          return b.pricePerDay - a.pricePerDay;
        case "size-asc":
          return a.sizeSqFt - b.sizeSqFt;
        case "size-desc":
          return b.sizeSqFt - a.sizeSqFt;
        case "footfall":
          return parseInt(b.footfall) - parseInt(a.footfall) || 0;
      }
    });
    return out;
  }, [q, type, from, maxDay, minSize, verifiedOnly, sort]);

  function clearAll() {
    setQ("");
    setType("");
    setFrom("");
    setMaxDay("");
    setMinSize("");
    setVerifiedOnly(false);
  }

  return (
    <div className="shell py-10">
      <div className="eyebrow">The market</div>
      <h1 className="mt-2 font-display text-3xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
        Browse spaces
      </h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[260px_1fr]">
        {/* Filters */}
        <aside className="h-fit rounded-xl border border-line bg-card p-5 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-estate">Filters</span>
            <button onClick={clearAll} className="text-xs font-medium text-muted hover:text-estate">
              Clear all
            </button>
          </div>

          <label className="mt-5 block text-xs font-semibold text-ink" htmlFor="f-q">
            Area or keyword
          </label>
          <input id="f-q" className="field mt-1.5" placeholder="Soho, corner, kitchen..." value={q} onChange={(e) => setQ(e.target.value)} />

          <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="f-type">
            Type of space
          </label>
          <select id="f-type" className="field mt-1.5" value={type} onChange={(e) => setType(e.target.value)}>
            <option value="">Any type</option>
            {UNIT_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="f-from">
            Must be available on
          </label>
          <input id="f-from" type="date" className="field mt-1.5" value={from} onChange={(e) => setFrom(e.target.value)} />

          <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="f-max">
            Max price per day
          </label>
          <select id="f-max" className="field mt-1.5" value={maxDay} onChange={(e) => setMaxDay(e.target.value)}>
            <option value="">Any budget</option>
            <option value="250">Up to £250</option>
            <option value="500">Up to £500</option>
            <option value="750">Up to £750</option>
            <option value="1200">Up to £1,200</option>
          </select>

          <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="f-size">
            Minimum size
          </label>
          <select id="f-size" className="field mt-1.5" value={minSize} onChange={(e) => setMinSize(e.target.value)}>
            <option value="">Any size</option>
            <option value="300">300+ sq ft</option>
            <option value="750">750+ sq ft</option>
            <option value="1500">1,500+ sq ft</option>
            <option value="3000">3,000+ sq ft</option>
          </select>

          <label className="mt-5 flex items-center gap-2.5 text-sm text-ink">
            <input
              type="checkbox"
              checked={verifiedOnly}
              onChange={(e) => setVerifiedOnly(e.target.checked)}
              className="h-4 w-4 rounded border-line accent-[#1B5E44]"
            />
            Verified landlords only
          </label>
        </aside>

        {/* Results */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-sm text-muted">
              {results.length} {results.length === 1 ? "space" : "spaces"} found
            </span>
            <select
              className="field !w-auto !py-2 text-sm"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="Sort results"
            >
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="size-asc">Size: small to large</option>
              <option value="size-desc">Size: large to small</option>
              <option value="footfall">Footfall: highest first</option>
            </select>
          </div>

          {results.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-line bg-card p-10 text-center">
              <h2 className="font-display text-lg font-semibold text-ink">No spaces match these filters</h2>
              <p className="mt-2 text-sm text-muted">
                Widen the budget or size range, or clear the filters to see the full market.
              </p>
              <button onClick={clearAll} className="btn-ghost mt-5">
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {results.map((l) => (
                <ListingCard key={l.id} listing={l} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
