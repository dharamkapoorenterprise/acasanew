"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getEnquiries, updateEnquiryStatus, Enquiry } from "@/lib/store";
import { LISTINGS, formatDate, formatGBP } from "@/lib/data";

// Demo assumption: the logged in landlord owns the first three listings.
// Once auth exists, this becomes a query for the landlord's own units.
const MY_LISTING_IDS = LISTINGS.slice(0, 3).map((l) => l.id);

export default function LandlordDashboard() {
  const [all, setAll] = useState<Enquiry[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setAll(getEnquiries());
    setReady(true);
  }, []);

  const myListings = LISTINGS.filter((l) => MY_LISTING_IDS.includes(l.id));
  const myEnquiries = useMemo(() => all.filter((e) => MY_LISTING_IDS.includes(e.listingId)), [all]);

  const pipelineValue = myEnquiries
    .filter((e) => e.status !== "Declined")
    .reduce((sum, e) => {
      const days = Math.round((new Date(e.endDate).getTime() - new Date(e.startDate).getTime()) / 86400000) + 1;
      return sum + Math.round((days / 7) * e.budgetPerWeek);
    }, 0);

  function setStatus(id: string, status: Enquiry["status"]) {
    updateEnquiryStatus(id, status);
    setAll(getEnquiries());
  }

  return (
    <div className="shell py-10">
      <div className="eyebrow">Landlord dashboard</div>
      <h1 className="mt-2 font-display text-3xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
        Your units and enquiries
      </h1>
      <p className="mt-2 max-w-xl text-sm text-muted">
        Preview dashboard on demo data: it treats you as the landlord of the three Soho, Shoreditch,
        and Chelsea units. Enquiries sent from listing pages appear here.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-line bg-card p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted">Active listings</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-ink">{myListings.length}</div>
        </div>
        <div className="rounded-xl border border-line bg-card p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted">Open enquiries</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-ink">
            {ready ? myEnquiries.filter((e) => e.status === "New" || e.status === "In discussion").length : 0}
          </div>
        </div>
        <div className="rounded-xl border border-line bg-card p-5">
          <div className="font-mono text-[11px] uppercase tracking-wider text-muted">Pipeline value</div>
          <div className="mt-1 font-mono text-2xl font-semibold text-estate">{formatGBP(pipelineValue)}</div>
        </div>
      </div>

      <h2 className="mt-12 font-display text-xl font-semibold text-ink">Enquiries received</h2>
      {!ready ? null : myEnquiries.length === 0 ? (
        <div className="mt-4 rounded-xl border border-dashed border-line bg-card p-8 text-center">
          <p className="text-sm text-muted">
            No enquiries yet on your units. To see this dashboard working, send a test enquiry from
            one of your listing pages.
          </p>
          <Link href={`/spaces/${MY_LISTING_IDS[0]}`} className="btn-ghost mt-4">
            Open your Soho listing
          </Link>
        </div>
      ) : (
        <div className="mt-4 space-y-4">
          {myEnquiries.map((e) => (
            <div key={e.id} className="rounded-xl border border-line bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="font-display text-base font-semibold text-ink">
                    {e.brandName} <span className="font-body text-sm font-normal text-muted">for</span>{" "}
                    <Link href={`/spaces/${e.listingId}`} className="text-estate hover:underline">
                      {e.listingTitle}
                    </Link>
                  </div>
                  <div className="mt-1 text-sm text-muted">{e.concept}</div>
                </div>
                <span className="rounded-full bg-estate-light px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-estate">
                  {e.status}
                </span>
              </div>

              <div className="mt-4 grid gap-3 border-t border-line pt-4 font-mono text-xs text-ink sm:grid-cols-3">
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted">Dates</div>
                  <div className="mt-0.5">{formatDate(e.startDate)} to {formatDate(e.endDate)}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted">Contact</div>
                  <div className="mt-0.5">{e.contactName}, {e.email}</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-wider text-muted">Weekly rate</div>
                  <div className="mt-0.5">{formatGBP(e.budgetPerWeek)}</div>
                </div>
              </div>

              {e.message && <p className="mt-3 text-sm italic text-muted">"{e.message}"</p>}

              <div className="mt-4 flex flex-wrap gap-2.5">
                <button onClick={() => setStatus(e.id, "In discussion")} className="btn-ghost !px-4 !py-1.5 !text-xs">
                  Move to discussion
                </button>
                <button onClick={() => setStatus(e.id, "Terms agreed")} className="btn-primary !px-4 !py-1.5 !text-xs">
                  Mark terms agreed
                </button>
                <button onClick={() => setStatus(e.id, "Declined")} className="btn-ghost !px-4 !py-1.5 !text-xs !text-muted">
                  Decline
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <h2 className="mt-12 font-display text-xl font-semibold text-ink">Your listings</h2>
      <div className="mt-4 overflow-x-auto rounded-xl border border-line bg-card">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-line font-mono text-[11px] uppercase tracking-wider text-muted">
              <th className="px-5 py-3.5 font-medium">Unit</th>
              <th className="px-5 py-3.5 font-medium">Type</th>
              <th className="px-5 py-3.5 font-medium">Weekly rate</th>
              <th className="px-5 py-3.5 font-medium">Available</th>
            </tr>
          </thead>
          <tbody>
            {myListings.map((l) => (
              <tr key={l.id} className="border-b border-line last:border-b-0">
                <td className="px-5 py-4">
                  <Link href={`/spaces/${l.id}`} className="font-medium text-ink hover:text-estate">
                    {l.title}
                  </Link>
                </td>
                <td className="px-5 py-4 text-muted">{l.unitType}</td>
                <td className="px-5 py-4 font-mono text-xs">{formatGBP(l.pricePerWeek)}</td>
                <td className="px-5 py-4 font-mono text-xs">
                  {formatDate(l.availableFrom)} to {formatDate(l.availableTo)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6">
        <Link href="/list-your-space" className="btn-primary">Add another unit</Link>
      </div>
    </div>
  );
}
