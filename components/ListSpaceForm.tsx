"use client";

import { useState } from "react";
import Link from "next/link";
import { UNIT_TYPES } from "@/lib/data";

export default function ListSpaceForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    landlordName: "",
    email: "",
    address: "",
    unitType: "",
    sizeSqFt: "",
    pricePerWeek: "",
    availableFrom: "",
    availableTo: "",
    minTermDays: "7",
    description: ""
  });

  function set(field: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const required: (keyof typeof form)[] = [
      "landlordName",
      "email",
      "address",
      "unitType",
      "sizeSqFt",
      "pricePerWeek",
      "availableFrom",
      "availableTo"
    ];
    if (required.some((k) => !form[k])) {
      setError("Complete every field except the description; brands need the full picture to enquire.");
      return;
    }
    setSent(true);
  }

  if (sent) {
    return (
      <div className="h-fit rounded-xl border border-estate bg-estate-light p-8">
        <div className="font-display text-xl font-semibold text-ink">Listing submitted</div>
        <p className="mt-3 text-sm leading-relaxed text-ink/80">
          The Acasa team will review the unit details, confirm verification with you by email, and
          publish the listing. Most listings go live within one working day.
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink/80">
          Once live, enquiries will appear in your landlord dashboard.
        </p>
        <Link href="/dashboard/landlord" className="btn-primary mt-6">
          View landlord dashboard
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="h-fit rounded-xl border border-line bg-card p-6 sm:p-8">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-estate">Unit details</div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="l-name">Your name or company</label>
          <input id="l-name" className="field mt-1.5" value={form.landlordName} onChange={(e) => set("landlordName", e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="l-email">Email</label>
          <input id="l-email" type="email" className="field mt-1.5" value={form.email} onChange={(e) => set("email", e.target.value)} />
        </div>
      </div>

      <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="l-address">Unit address</label>
      <input id="l-address" className="field mt-1.5" placeholder="Street, area, postcode" value={form.address} onChange={(e) => set("address", e.target.value)} />

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="l-type">Type of space</label>
          <select id="l-type" className="field mt-1.5" value={form.unitType} onChange={(e) => set("unitType", e.target.value)}>
            <option value="">Select a type</option>
            {UNIT_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="l-size">Size (sq ft)</label>
          <input id="l-size" type="number" min="1" className="field mt-1.5" value={form.sizeSqFt} onChange={(e) => set("sizeSqFt", e.target.value)} />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="l-price">Asking price per week (£)</label>
          <input id="l-price" type="number" min="1" className="field mt-1.5" value={form.pricePerWeek} onChange={(e) => set("pricePerWeek", e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="l-min">Minimum term (days)</label>
          <input id="l-min" type="number" min="1" className="field mt-1.5" value={form.minTermDays} onChange={(e) => set("minTermDays", e.target.value)} />
        </div>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="l-from">Available from</label>
          <input id="l-from" type="date" className="field mt-1.5" value={form.availableFrom} onChange={(e) => set("availableFrom", e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="l-to">Available until</label>
          <input id="l-to" type="date" className="field mt-1.5" value={form.availableTo} onChange={(e) => set("availableTo", e.target.value)} />
        </div>
      </div>

      <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="l-desc">Description (optional)</label>
      <textarea id="l-desc" rows={4} className="field mt-1.5" placeholder="Condition, fit out, access, anything a brand should know" value={form.description} onChange={(e) => set("description", e.target.value)} />

      {error && (
        <p className="mt-4 rounded-lg bg-saffron-light px-4 py-2.5 text-sm text-ink" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary mt-6 w-full">
        Submit listing for review
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        Listing is free. Photo upload and availability calendar follow after verification.
      </p>
    </form>
  );
}
