"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Listing, formatGBP } from "@/lib/data";
import { addEnquiry } from "@/lib/store";

export default function EnquiryPanel({ listing }: { listing: Listing }) {
  const [brandName, setBrandName] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [concept, setConcept] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const estimate = useMemo(() => {
    if (!startDate || !endDate) return null;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const days = Math.round((end.getTime() - start.getTime()) / 86400000) + 1;
    if (days <= 0) return null;
    const weeks = Math.floor(days / 7);
    const remainder = days % 7;
    const cost = weeks * listing.pricePerWeek + remainder * listing.pricePerDay;
    return { days, cost };
  }, [startDate, endDate, listing]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!brandName || !contactName || !email || !concept || !startDate || !endDate) {
      setError("Fill in every field so the landlord can assess the enquiry properly.");
      return;
    }
    if (!estimate) {
      setError("The end date needs to be on or after the start date.");
      return;
    }
    if (estimate.days < listing.minTermDays) {
      setError(`This landlord's minimum term is ${listing.minTermDays} days.`);
      return;
    }
    if (estimate.days > listing.maxTermDays) {
      setError(`This landlord's maximum term is ${listing.maxTermDays} days.`);
      return;
    }

    addEnquiry({
      listingId: listing.id,
      listingTitle: listing.title,
      brandName,
      contactName,
      email,
      concept,
      startDate,
      endDate,
      budgetPerWeek: listing.pricePerWeek,
      message
    });
    setSent(true);
  }

  if (sent) {
    return (
      <div className="mt-5 rounded-xl border border-estate bg-estate-light p-6">
        <div className="font-display text-lg font-semibold text-ink">Enquiry sent</div>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">
          {listing.landlord} has received your enquiry for {listing.title}. Track its status and the
          landlord's response from your dashboard.
        </p>
        <Link href="/dashboard/brand" className="btn-primary mt-5 w-full">
          Go to my dashboard
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-5 rounded-xl border border-line bg-card p-6">
      <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-estate">Enquire about this space</div>

      <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="e-brand">Brand or business name</label>
      <input id="e-brand" className="field mt-1.5" value={brandName} onChange={(e) => setBrandName(e.target.value)} placeholder="e.g. Aster Studio" />

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="e-name">Your name</label>
          <input id="e-name" className="field mt-1.5" value={contactName} onChange={(e) => setContactName(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="e-email">Email</label>
          <input id="e-email" type="email" className="field mt-1.5" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
      </div>

      <label className="mt-3 block text-xs font-semibold text-ink" htmlFor="e-concept">What will you use the space for?</label>
      <input id="e-concept" className="field mt-1.5" value={concept} onChange={(e) => setConcept(e.target.value)} placeholder="e.g. Womenswear pop up with weekend events" />

      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="e-start">Start date</label>
          <input id="e-start" type="date" className="field mt-1.5" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-semibold text-ink" htmlFor="e-end">End date</label>
          <input id="e-end" type="date" className="field mt-1.5" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </div>
      </div>

      <label className="mt-3 block text-xs font-semibold text-ink" htmlFor="e-msg">Message to the landlord (optional)</label>
      <textarea id="e-msg" rows={3} className="field mt-1.5" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Anything that helps your enquiry stand out" />

      {estimate && (
        <div className="mt-4 flex items-baseline justify-between rounded-lg bg-estate-light px-4 py-3">
          <span className="text-sm text-ink/80">{estimate.days} days, estimated licence fee</span>
          <span className="font-mono text-base font-semibold text-estate">{formatGBP(estimate.cost)}</span>
        </div>
      )}

      {error && (
        <p className="mt-3 rounded-lg bg-saffron-light px-4 py-2.5 text-sm text-ink" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary mt-5 w-full">
        Send enquiry
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        No payment is taken at this stage. Terms are agreed before anything is committed.
      </p>
    </form>
  );
}
