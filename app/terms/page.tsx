export const metadata = { title: "Terms and Conditions | Acasa" };

const SECTIONS = [
  {
    t: "1. About these terms",
    b: [
      "These terms and conditions govern your use of the Acasa platform, operated from London, United Kingdom. By creating an account, listing a space, or sending an enquiry, you agree to these terms.",
      "Acasa is a marketplace. We connect commercial landlords with brands and businesses seeking short term occupation of commercial space. We are not a party to any licence agreement concluded between a landlord and a brand."
    ]
  },
  {
    t: "2. Accounts and eligibility",
    b: [
      "You must be at least 18 years old and have the legal capacity to enter into commercial agreements to use Acasa.",
      "You are responsible for the accuracy of the information on your account and for keeping your login credentials secure. You must notify us promptly of any unauthorised use of your account."
    ]
  },
  {
    t: "3. Listings and verification",
    b: [
      "Landlords may only list units they own or are authorised to manage. Acasa requires evidence of ownership or management authority before a listing is published, and may remove any listing at its discretion.",
      "Landlords are responsible for ensuring listing information (size, price, availability, features, photographs) is accurate and kept up to date, and that the unit can lawfully be used for the purposes described."
    ]
  },
  {
    t: "4. Enquiries, terms, and agreements",
    b: [
      "Enquiries sent through the platform are expressions of interest, not binding offers. A booking is agreed only when both parties accept the term summary through the platform.",
      "The licence agreement for occupation of a unit is entered into directly between the landlord and the brand. Acasa records the agreed commercial terms but does not draft, sign, or enforce the licence agreement. Both parties are strongly advised to obtain independent legal advice before signing.",
      "Deposits, payment schedules, insurance requirements, and permitted use are matters for the landlord and brand to agree, and should be reflected in the term summary and the licence agreement."
    ]
  },
  {
    t: "5. Fees",
    b: [
      "Listing a space and sending enquiries are free of charge.",
      "When a booking completes, Acasa charges the landlord a success fee of 10% of the total licence fee agreed in the term summary. The success fee is invoiced to the landlord and is payable within 14 days of the booking start date.",
      "No fee is payable on enquiries or negotiations that do not result in a completed booking."
    ]
  },
  {
    t: "6. Acceptable use",
    b: [
      "You must not use the platform to circumvent fees (for example, by taking a deal sourced through Acasa off platform to avoid the success fee), post false or misleading information, infringe any third party rights, or use the platform for any unlawful purpose.",
      "Acasa may suspend or terminate accounts that breach these terms."
    ]
  },
  {
    t: "7. Liability",
    b: [
      "Acasa provides the platform on an as-is basis. To the maximum extent permitted by law, Acasa is not liable for the conduct of landlords or brands, the condition or legality of any listed unit, the performance of any licence agreement, or any loss of profit or business arising from use of the platform.",
      "Nothing in these terms excludes liability for fraud or for death or personal injury caused by negligence."
    ]
  },
  {
    t: "8. Changes and governing law",
    b: [
      "We may update these terms from time to time. Material changes will be notified through the platform, and continued use after notification constitutes acceptance.",
      "These terms are governed by the laws of England and Wales, and the courts of England and Wales have exclusive jurisdiction."
    ]
  }
];

export default function TermsPage() {
  return (
    <div className="shell max-w-3xl py-14">
      <div className="eyebrow fade-up">Legal</div>
      <h1 className="fade-up fade-d1 mt-3 font-display text-5xl leading-tight text-ink" style={{ fontWeight: 600 }}>
        Terms and Conditions
      </h1>
      <p className="fade-up fade-d2 mt-4 text-sm text-muted">
        Last updated: July 2026. This is a plain language summary of Acasa's operating terms. It
        should be reviewed by a solicitor before the platform accepts live bookings.
      </p>
      <div className="mt-10 space-y-10">
        {SECTIONS.map((s) => (
          <section key={s.t} className="reveal">
            <h2 className="font-display text-2xl font-semibold text-ink">{s.t}</h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-ink/80">
              {s.b.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
