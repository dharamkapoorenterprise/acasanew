import Link from "next/link";

export const metadata = { title: "How it works | Acasa" };

const BRAND_STEPS = [
  {
    t: "Search the market",
    d: "Filter by area, type of space, size, budget, and dates. Every listing shows real pricing and a live availability window, so there is no guessing game."
  },
  {
    t: "Send a structured enquiry",
    d: "One form captures your brand, concept, exact dates, and message. The landlord sees an estimated licence fee alongside it, so both sides start from the same numbers."
  },
  {
    t: "Agree terms",
    d: "Dates, price, deposit, and any conditions are captured in a term summary both sides can see. When both accept, the deal is agreed."
  },
  {
    t: "Trade, then extend if it works",
    d: "Move in on the agreed date. If the space performs, request an extension through the platform rather than starting from scratch."
  }
];

const LANDLORD_STEPS = [
  {
    t: "List the unit",
    d: "Address, type, size, weekly price, availability window, and photos. Listing is free and takes minutes."
  },
  {
    t: "Get verified",
    d: "Acasa confirms you own or manage the unit. Verified listings carry a badge and receive materially more enquiries."
  },
  {
    t: "Review qualified enquiries",
    d: "Each enquiry arrives with the brand, concept, dates, and estimated fee. Accept, negotiate, or decline from your dashboard."
  },
  {
    t: "Close and get paid",
    d: "Terms are agreed in writing through the platform. Acasa's success fee applies only when a booking completes."
  }
];

const FAQS = [
  {
    q: "What does Acasa charge?",
    a: "Listing and browsing are free. When a booking completes, Acasa charges a success fee of 10% of the total licence fee, paid by the landlord out of the booking value. There are no subscriptions and no charge for enquiries that do not convert."
  },
  {
    q: "What term lengths are supported?",
    a: "Anything from a single day to around six months. Each landlord sets their own minimum and maximum term per unit, and the platform enforces those limits on every enquiry."
  },
  {
    q: "Who signs the agreement?",
    a: "The licence agreement is between the landlord and the brand directly. Acasa captures and communicates the commercial terms both sides agreed. We recommend both parties have the final agreement reviewed by a solicitor."
  },
  {
    q: "What kinds of brands use Acasa?",
    a: "The platform is industry agnostic by design: fashion and footwear pop ups, food and beverage residencies, furniture and design showrooms, beauty launches, sample sales, press days, and event activations all fit."
  },
  {
    q: "How does verification work?",
    a: "Landlords provide evidence of ownership or management authority for the listed unit. Brands can optionally verify their company registration. Verified accounts carry a badge across the platform."
  },
  {
    q: "Is a deposit required?",
    a: "Usually, yes. The deposit amount is set by the landlord and shown in the term summary before anything is agreed, so there are no surprises at signing."
  }
];

export default function HowItWorksPage() {
  return (
    <div className="py-12">
      <div className="shell">
        <div className="eyebrow">The process</div>
        <h1 className="mt-3 max-w-2xl font-display text-4xl leading-tight tracking-tight text-ink" style={{ fontWeight: 700 }}>
          One platform, two sides, one agreed set of terms.
        </h1>
        <p className="mt-4 max-w-2xl leading-relaxed text-muted">
          Acasa runs a disciplined deal process from first search to final signature: qualify
          both sides, put real numbers on the table early, and capture everything that is agreed
          in writing. Below is exactly how the platform operates, step by step, for both sides.
        </p>
      </div>

      {/* Brands */}
      <section className="shell mt-14">
        <h2 className="font-display text-2xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
          For brands
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {BRAND_STEPS.map((s, i) => (
            <div key={s.t} className="lift-card reveal rounded-xl border border-line bg-card p-6">
              <div className="font-mono text-xs text-estate">Step {i + 1}</div>
              <h3 className="mt-2 font-display text-base font-semibold text-ink">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
            </div>
          ))}
        </div>
        <Link href="/browse" className="btn-primary mt-6">
          Start browsing
        </Link>
      </section>

      {/* Landlords */}
      <section id="landlords" className="mt-14 border-y border-line bg-estate-light py-14">
        <div className="shell">
          <h2 className="font-display text-2xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
            For landlords
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {LANDLORD_STEPS.map((s, i) => (
              <div key={s.t} className="lift-card reveal rounded-xl border border-line bg-card p-6">
                <div className="font-mono text-xs text-estate">Step {i + 1}</div>
                <h3 className="mt-2 font-display text-base font-semibold text-ink">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.d}</p>
              </div>
            ))}
          </div>
          <Link href="/list-your-space" className="btn-ink mt-6">
            List your space
          </Link>
        </div>
      </section>

      {/* Fees */}
      <section className="shell mt-14">
        <h2 className="font-display text-2xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
          Fees, in one paragraph
        </h2>
        <div className="mt-5 max-w-2xl rounded-xl border border-line bg-card p-6">
          <p className="leading-relaxed text-ink/85">
            Listing is free. Enquiring is free. When a booking completes, Acasa charges a success
            fee of <span className="font-mono font-semibold text-estate">10%</span> of the total
            licence fee, paid by the landlord. That is the entire fee structure: no subscriptions,
            no listing charges, no fee on deals that do not close.
          </p>
        </div>
      </section>


      {/* Behind the scenes */}
      <section className="mt-14 border-y border-line bg-estate-light py-14">
        <div className="shell">
          <h2 className="reveal font-display text-3xl text-ink" style={{ fontWeight: 600 }}>
            How the platform operates behind the scenes
          </h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {[
              {
                t: "Verification before anything goes live",
                d: "Every landlord provides evidence of ownership or management authority before a listing is published. Acasa reviews the documentation, and only verified units carry the verified badge. Brands can optionally verify their company registration, which strengthens their enquiries."
              },
              {
                t: "Qualified enquiries, not open inboxes",
                d: "A brand cannot send a vague message. Every enquiry must include the brand name, the concept, exact start and end dates inside the unit's availability window, and sits alongside a calculated licence fee estimate. The platform blocks enquiries that fall outside the landlord's minimum or maximum term."
              },
              {
                t: "A structured term summary on every deal",
                d: "Once a landlord engages with an enquiry, the commercial terms live in one place: dates, total licence fee, deposit, and any conditions. Both parties see the same summary at all times, and changes during negotiation are visible to both sides. When both accept, the terms are locked and time stamped."
              },
              {
                t: "The licence agreement",
                d: "The short term licence is signed between the landlord and the brand directly. Acasa produces the agreed commercial terms for insertion into the agreement and recommends both parties have the final document reviewed by a solicitor before signing."
              },
              {
                t: "Deposits and payment",
                d: "The deposit amount is set by the landlord and displayed in the term summary before anything is agreed. Payment of the licence fee and deposit follows the schedule captured in the terms. Acasa's success fee is invoiced to the landlord only once the booking completes."
              },
              {
                t: "During the term and beyond",
                d: "Both dashboards track the live booking. If the space performs, the brand can request an extension through the platform, which reuses the agreed terms rather than starting from zero. If issues arise, both sides have a written record of exactly what was agreed."
              }
            ].map((b, i) => (
              <div key={b.t} className={`lift-card reveal ${i % 2 === 1 ? "reveal-d1" : ""} rounded-xl border border-line bg-card p-6`}>
                <h3 className="font-display text-xl font-semibold text-ink">{b.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{b.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="shell mt-14 pb-4">
        <h2 className="font-display text-2xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
          Common questions
        </h2>
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {FAQS.map((f) => (
            <div key={f.q} className="lift-card reveal rounded-xl border border-line bg-card p-6">
              <h3 className="font-display text-base font-semibold text-ink">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
