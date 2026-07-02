"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getEnquiries, getSaved, Enquiry } from "@/lib/store";
import { LISTINGS, formatDate, formatGBP } from "@/lib/data";
import ListingCard from "./ListingCard";

const STATUS_STYLES: Record<Enquiry["status"], string> = {
  "New": "bg-saffron-light text-ink",
  "In discussion": "bg-estate-light text-estate",
  "Terms agreed": "bg-estate text-paper",
  "Declined": "bg-line text-muted"
};

export default function BrandDashboard() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setEnquiries(getEnquiries());
    setSavedIds(getSaved());
    setReady(true);
  }, []);

  const saved = LISTINGS.filter((l) => savedIds.includes(l.id));

  return (
    <div className="shell py-10">
      <div className="eyebrow">Brand dashboard</div>
      <h1 className="mt-2 font-display text-3xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
        Your enquiries and saved spaces
      </h1>
      <p className="mt-2 max-w-xl text-sm text-muted">
        This is a preview dashboard running on local demo data. Accounts, messaging, and live
        status updates arrive with the platform's database layer.
      </p>

      <h2 className="mt-10 font-display text-xl font-semibold text-ink">Enquiries sent</h2>
      {!ready ? null : enquiries.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-line bg-card p-8 text-center">
          <p className="text-sm text-muted">No enquiries yet. Find a space and send your first one.</p>
          <Link href="/browse" className="btn-primary mt-4">Browse spaces</Link>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-card">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b border-line font-mono text-[11px] uppercase tracking-wider text-muted">
                <th className="px-5 py-3.5 font-medium">Space</th>
                <th className="px-5 py-3.5 font-medium">Concept</th>
                <th className="px-5 py-3.5 font-medium">Dates</th>
                <th className="px-5 py-3.5 font-medium">Weekly rate</th>
                <th className="px-5 py-3.5 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map((e) => (
                <tr key={e.id} className="border-b border-line last:border-b-0">
                  <td className="px-5 py-4">
                    <Link href={`/spaces/${e.listingId}`} className="font-medium text-ink hover:text-estate">
                      {e.listingTitle}
                    </Link>
                  </td>
                  <td className="px-5 py-4 text-muted">{e.concept}</td>
                  <td className="px-5 py-4 font-mono text-xs">
                    {formatDate(e.startDate)} to {formatDate(e.endDate)}
                  </td>
                  <td className="px-5 py-4 font-mono text-xs">{formatGBP(e.budgetPerWeek)}</td>
                  <td className="px-5 py-4">
                    <span className={`rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider ${STATUS_STYLES[e.status]}`}>
                      {e.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2 className="mt-12 font-display text-xl font-semibold text-ink">Saved spaces</h2>
      {!ready ? null : saved.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-line bg-card p-8 text-center">
          <p className="text-sm text-muted">
            Nothing saved yet. Use the save button on any listing to build a shortlist.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
