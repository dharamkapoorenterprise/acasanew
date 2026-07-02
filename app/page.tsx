import Link from "next/link";
import { LISTINGS } from "@/lib/data";
import ListingCard from "@/components/ListingCard";
import HeroSearch from "@/components/HeroSearch";

const TICKER_ITEMS = [
  "Retail units", "Showrooms", "Pop ups", "Event space", "Cafes and restaurants",
  "Kiosks", "Trunk shows", "Product launches", "Warehouse space", "Brand residencies"
];

export default function HomePage() {
  const featured = LISTINGS.filter((l) => l.verified).slice(0, 6);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="orb left-[-120px] top-[-80px] h-[380px] w-[380px] bg-estate" />
        <div className="orb bottom-[-140px] right-[-100px] h-[420px] w-[420px] bg-saffron" style={{ animationDelay: "4s" }} />
        <div className="shell relative grid gap-10 py-16 md:grid-cols-[1.2fr_1fr] md:items-center md:py-24">
          <div>
            <div className="eyebrow fade-up">Short term commercial space</div>
            <h1
              className="fade-up fade-d1 mt-4 font-display text-5xl leading-[1.02] text-ink sm:text-6xl lg:text-7xl"
              style={{ fontWeight: 600 }}
            >
              Empty units cost money.
              <br />
              <span className="italic text-estate">Brands want them.</span>
            </h1>
            <p className="fade-up fade-d2 mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Acasa matches commercial landlords with brands looking for retail, showroom,
              hospitality, and event space, from a single day up to six months. Real units, clear
              terms, deals that actually close.
            </p>
            <div className="fade-up fade-d3 mt-8 flex flex-wrap gap-3">
              <Link href="/browse" className="btn-primary">
                Browse spaces
              </Link>
              <Link href="/list-your-space" className="btn-ghost">
                List your space
              </Link>
            </div>
          </div>

          <div className="fade-up fade-d4">
            <HeroSearch />
          </div>
        </div>
      </section>

      {/* Ticker */}
      <section className="ticker-mask border-b border-line bg-card py-4" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {TICKER_ITEMS.map((t) => (
                <span key={`${copy}-${t}`} className="mx-6 flex items-center gap-6 font-mono text-[11px] uppercase tracking-[0.24em] text-muted">
                  {t} <span className="text-estate">&middot;</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Proof strip */}
      <section className="border-b border-line bg-estate-light">
        <div className="shell grid grid-cols-2 gap-6 py-10 font-mono text-sm md:grid-cols-4">
          {[
            { v: "1 day to 6 months", d: "every term in between" },
            { v: "Any industry", d: "fashion to food to furniture" },
            { v: "Verified listings", d: "ownership checked before going live" },
            { v: "Structured terms", d: "dates, price, and deposit in writing" }
          ].map((s, i) => (
            <div key={s.v} className={["reveal", "reveal reveal-d1", "reveal reveal-d2", "reveal reveal-d3"][i]}>
              <div className="text-xl font-semibold text-estate">{s.v}</div>
              <div className="mt-1 text-muted">{s.d}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured spaces */}
      <section className="py-16">
        <div className="shell">
          <div className="reveal flex items-end justify-between gap-4">
            <div>
              <div className="eyebrow">Available now</div>
              <h2 className="mt-2 font-display text-4xl text-ink" style={{ fontWeight: 600 }}>
                Featured spaces
              </h2>
            </div>
            <Link href="/browse" className="hidden text-sm font-semibold text-estate hover:underline sm:block">
              View all spaces
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((l, i) => (
              <div key={l.id} className={`reveal ${i % 3 === 1 ? "reveal-d1" : i % 3 === 2 ? "reveal-d2" : ""}`}>
                <ListingCard listing={l} />
              </div>
            ))}
          </div>

          <div className="mt-8 text-center sm:hidden">
            <Link href="/browse" className="btn-ghost">
              View all spaces
            </Link>
          </div>
        </div>
      </section>

      {/* Two sides */}
      <section className="relative overflow-hidden border-t border-line bg-estate-light py-16">
        <div className="orb right-[10%] top-[-120px] h-[300px] w-[300px] bg-estate" />
        <div className="shell relative grid gap-6 md:grid-cols-2">
          <div className="reveal lift-card rounded-xl border border-line bg-card p-8">
            <div className="eyebrow">For brands</div>
            <h3 className="mt-3 font-display text-3xl text-ink" style={{ fontWeight: 600 }}>
              Test physical retail without a five year lease
            </h3>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
              <li>Browse verified units with real pricing, sizes, and availability windows.</li>
              <li>Send a structured enquiry with your concept, dates, and budget in one step.</li>
              <li>Agree terms through the platform: dates, price, deposit, all in writing.</li>
              <li>Trade for a weekend or stay for six months. Extend if it works.</li>
            </ul>
            <Link href="/browse" className="btn-primary mt-6">
              Find a space
            </Link>
          </div>

          <div className="reveal reveal-d1 lift-card rounded-xl border border-line bg-card p-8">
            <div className="eyebrow">For landlords</div>
            <h3 className="mt-3 font-display text-3xl text-ink" style={{ fontWeight: 600 }}>
              Turn vacant units into income between tenants
            </h3>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted">
              <li>List a unit in minutes: size, price, availability window, photos, features.</li>
              <li>Receive qualified enquiries from real brands, not tyre kickers.</li>
              <li>Set your own minimum and maximum term, from a single day up to six months.</li>
              <li>Keep the unit active, lit, and attractive while you market the long term let.</li>
            </ul>
            <Link href="/list-your-space" className="btn-ink mt-6">
              List your space
            </Link>
          </div>
        </div>
      </section>

      {/* How it works preview */}
      <section className="py-16">
        <div className="shell">
          <div className="reveal">
            <div className="eyebrow">The process</div>
            <h2 className="mt-2 font-display text-4xl text-ink" style={{ fontWeight: 600 }}>
              From enquiry to keys, in one place
            </h2>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                t: "Match",
                d: "Brands find units by location, size, price, and dates. Landlords receive enquiries only from concepts that fit their unit and its availability window."
              },
              {
                t: "Agree terms",
                d: "Dates, price, deposit, and conditions are captured in a structured term summary both sides can see, negotiate, and accept in writing."
              },
              {
                t: "Trade",
                d: "The brand moves in on the agreed date under a short term licence. Acasa stays in the loop through the term, including extensions and renewals."
              }
            ].map((s, i) => (
              <div key={s.t} className={`reveal ${i === 1 ? "reveal-d1" : i === 2 ? "reveal-d2" : ""} lift-card rounded-xl border border-line bg-card p-6`}>
                <div className="icon-float inline-block font-display text-3xl text-estate" style={{ animationDelay: `${i}s` }}>
                  0{i + 1}
                </div>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
              </div>
            ))}
          </div>
          <Link href="/how-it-works" className="mt-8 inline-block text-sm font-semibold text-estate hover:underline">
            See the full process, including fees
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden border-t border-line bg-card py-20">
        <div className="orb left-[30%] top-[-100px] h-[320px] w-[320px] bg-estate" />
        <div className="shell relative text-center">
          <h2 className="reveal font-display text-4xl text-ink sm:text-5xl" style={{ fontWeight: 600 }}>
            The next tenant might only need <span className="italic text-estate">six weeks.</span>
          </h2>
          <p className="reveal reveal-d1 mx-auto mt-4 max-w-xl text-muted">
            Whether you own the unit or want to trade from it, Acasa gets the deal done.
          </p>
          <div className="reveal reveal-d2 mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/signup" className="btn-primary">
              Create an account
            </Link>
            <Link href="/browse" className="btn-ghost">
              Browse spaces
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
