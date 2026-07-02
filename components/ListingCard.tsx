import Link from "next/link";
import { Listing, formatGBP, formatDate } from "@/lib/data";
import SpaceVisual from "./SpaceVisual";

export default function ListingCard({ listing }: { listing: Listing }) {
  return (
    <Link
      href={`/spaces/${listing.id}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-line bg-card lift-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-estate"
    >
      <div className="relative h-44 overflow-hidden">
        <SpaceVisual
          hue={listing.hue}
          seed={listing.seed}
          label={listing.title}
          className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div className="absolute left-3 top-3 flex gap-2">
          <span className="rounded-full bg-ink/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-paper">
            {listing.unitType}
          </span>
          {listing.verified && (
            <span className="rounded-full bg-saffron px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-ink">
              Verified
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="text-xs font-medium text-muted">
          {listing.area}, {listing.city}
        </div>
        <h3 className="mt-1 font-display text-base font-semibold leading-snug text-ink group-hover:text-estate">
          {listing.title}
        </h3>

        <div className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-3 font-mono text-xs text-ink">
          <div>
            <div className="text-[10px] uppercase tracking-wider text-muted">From</div>
            <div className="mt-0.5 font-semibold">{formatGBP(listing.pricePerDay)}/day</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-muted">Size</div>
            <div className="mt-0.5">{listing.sizeSqFt.toLocaleString()} sq ft</div>
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-muted">Free from</div>
            <div className="mt-0.5">{formatDate(listing.availableFrom).slice(0, 6)}</div>
          </div>
        </div>
      </div>
    </Link>
  );
}
