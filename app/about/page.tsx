export const metadata = { title: "About | Acasa" };

export default function AboutPage() {
  return (
    <div className="shell max-w-3xl py-14">
      <div className="eyebrow fade-up">About Acasa</div>
      <h1 className="fade-up fade-d1 mt-3 font-display text-5xl leading-tight text-ink" style={{ fontWeight: 600 }}>
        The marketplace for short term commercial space.
      </h1>
      <div className="fade-up fade-d2 mt-6 space-y-5 leading-relaxed text-ink/85">
        <p>
          Commercial property has a timing problem. Landlords with vacant units lose money every
          week a space sits dark, and a dark unit drags down the pitch to long term tenants too.
          On the other side, brands of every kind want physical presence but cannot justify a five
          year commitment to get it. The demand exists on both sides; what was missing was a
          credible way to match it, price it, and paper it quickly.
        </p>
        <p>
          Acasa is that missing layer. Landlords list verified units with real pricing, sizes,
          and live availability windows. Brands search by location, budget, and dates, then send
          structured enquiries with their concept and exact requirements. When both sides want to
          proceed, the commercial terms (dates, licence fee, deposit, conditions) are captured in
          a single term summary that both parties see, negotiate, and accept in writing.
        </p>
        <p>
          Every listing is verified before it goes live, every enquiry is qualified before it
          reaches a landlord, and every agreed deal has a clear written record. Pricing on the
          platform is grounded in real transaction data rather than aspiration, so both sides
          start from numbers that reflect what short term space actually trades for.
        </p>
        <p>
          The platform is industry agnostic by design: it works the same for a three day sneaker
          launch, a weekend sample sale, a food and beverage residency, and a four month furniture
          showroom. Terms run from a single day to around six months, with each landlord setting
          their own limits per unit.
        </p>
        <p className="font-medium text-ink">
          Based in London, starting with London, built to go further.
        </p>
      </div>
    </div>
  );
}
