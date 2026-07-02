import { notFound } from "next/navigation";
import Link from "next/link";
import { LISTINGS, getListing, formatGBP, formatDate } from "@/lib/data";
import SpaceVisual from "@/components/SpaceVisual";
import EnquiryPanel from "@/components/EnquiryPanel";
import SaveButton from "@/components/SaveButton";
import ListingCard from "@/components/ListingCard";

export function generateStaticParams() {
  return LISTINGS.map((l) => ({ id: l.id }));
}

export function generateMetadata({ params }: { params: { id: string } }) {
  const listing = getListing(params.id);
  return { title: listing ? `${listing.title} | Acasa` : "Space | Acasa" };
}

export default function ListingPage({ params }: { params: { id: string } }) {
  const listing = getListing(params.id);
  if (!listing) notFound();

  const similar = LISTINGS.filter((l) => l.id !== listing.id && l.unitType === listing.unitType).slice(0, 3);

  return (
    <div className="shell py-10">
      <nav className="text-xs text-muted">
        <Link href="/browse" className="hover:text-estate">
          Browse spaces
        </Link>{" "}
        / <span className="text-ink">{listing.area}</span>
      </nav>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        {/* Left column */}
        <div>
          <div className="overflow-hidden rounded-xl border border-line">
            <SpaceVisual hue={listing.hue} seed={listing.seed} label={listing.title} className="h-72 w-full sm:h-96" />
          </div>

          <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-paper">
                  {listing.unitType}
                </span>
                {listing.verified && (
                  <span className="rounded-full bg-saffron px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink">
                    Verified landlord
                  </span>
                )}
              </div>
              <h1 className="mt-3 font-display text-3xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
                {listing.title}
              </h1>
              <p className="mt-1 text-sm text-muted">{listing.address}</p>
            </div>
            <SaveButton listingId={listing.id} />
          </div>

          <p className="mt-6 max-w-2xl leading-relaxed text-ink/85">{listing.description}</p>

          <h2 className="mt-10 font-display text-lg font-semibold text-ink">What this space includes</h2>
          <ul className="mt-4 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
            {listing.features.map((f) => (
              <li key={f} className="flex items-start gap-2.5 text-sm text-ink/85">
                <svg className="mt-0.5 h-4 w-4 shrink-0 text-estate" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7.5 7.5a1 1 0 01-1.4 0l-3.5-3.5a1 1 0 111.4-1.4l2.8 2.79 6.8-6.8a1 1 0 011.4 0z" clipRule="evenodd" />
                </svg>
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-10 rounded-xl border border-line bg-estate-light p-5 text-sm leading-relaxed text-ink/80">
            <strong className="font-semibold text-ink">Note on agreements:</strong> once terms are agreed,
            the licence agreement between landlord and brand should be reviewed by a qualified solicitor.
            Acasa captures and communicates the commercial terms; it does not provide legal advice.
          </div>
        </div>

        {/* Right column: term sheet plus enquiry */}
        <div className="h-fit lg:sticky lg:top-24">
          <div className="rounded-xl border border-line bg-card p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-estate">Term summary</div>

            <div className="mt-4">
              <div className="spec-row">
                <span className="spec-label">Price per day</span>
                <span className="spec-value font-semibold">{formatGBP(listing.pricePerDay)}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Price per week</span>
                <span className="spec-value font-semibold">{formatGBP(listing.pricePerWeek)}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Size</span>
                <span className="spec-value">{listing.sizeSqFt.toLocaleString()} sq ft</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Frontage</span>
                <span className="spec-value">{listing.frontageFt} ft</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Footfall</span>
                <span className="spec-value">{listing.footfall}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Minimum term</span>
                <span className="spec-value">{listing.minTermDays} {listing.minTermDays === 1 ? "day" : "days"}</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Maximum term</span>
                <span className="spec-value">{listing.maxTermDays} days</span>
              </div>
              <div className="spec-row">
                <span className="spec-label">Available</span>
                <span className="spec-value">
                  {formatDate(listing.availableFrom)} to {formatDate(listing.availableTo)}
                </span>
              </div>
              <div className="spec-row !border-b-0">
                <span className="spec-label">Landlord</span>
                <span className="spec-value">{listing.landlord}</span>
              </div>
            </div>
          </div>

          <EnquiryPanel listing={listing} />
        </div>
      </div>

      {similar.length > 0 && (
        <section className="mt-16 border-t border-line pt-10">
          <h2 className="font-display text-2xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
            Similar spaces
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similar.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
