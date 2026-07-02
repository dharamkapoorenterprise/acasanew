import ListSpaceForm from "@/components/ListSpaceForm";

export const metadata = { title: "List your space | Acasa" };

export default function ListYourSpacePage() {
  return (
    <div className="shell grid gap-12 py-12 lg:grid-cols-[1fr_1.3fr]">
      <div>
        <div className="eyebrow">For landlords</div>
        <h1 className="mt-3 font-display text-4xl leading-tight tracking-tight text-ink" style={{ fontWeight: 700 }}>
          A vacant unit is a cost centre. List it in minutes.
        </h1>
        <p className="mt-4 leading-relaxed text-muted">
          Tell us about the unit once. Acasa puts it in front of brands actively looking for short
          term space, qualifies enquiries before they reach you, and captures agreed terms in
          writing.
        </p>

        <div className="mt-8 space-y-5">
          {[
            {
              t: "You stay in control",
              d: "Set your own price, minimum term, availability window, and house rules. Decline any enquiry, no reason needed."
            },
            {
              t: "Enquiries arrive qualified",
              d: "Every enquiry includes the brand, concept, exact dates, and an estimated licence fee, so you can assess it in thirty seconds."
            },
            {
              t: "No fee until a deal closes",
              d: "Listing is free. Acasa charges a success fee only when a booking completes, so incentives stay aligned."
            },
            {
              t: "Verification builds trust",
              d: "Verified landlords receive materially more enquiries. Verification confirms ownership or management authority for the unit."
            }
          ].map((b) => (
            <div key={b.t} className="border-l-2 border-estate pl-4">
              <h2 className="font-display text-base font-semibold text-ink">{b.t}</h2>
              <p className="mt-1 text-sm leading-relaxed text-muted">{b.d}</p>
            </div>
          ))}
        </div>
      </div>

      <ListSpaceForm />
    </div>
  );
}
