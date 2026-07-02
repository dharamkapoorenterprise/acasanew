export const metadata = { title: "Privacy Policy | Acasa" };

const SECTIONS = [
  {
    t: "1. Who we are",
    b: [
      "Acasa operates a marketplace connecting commercial landlords with brands seeking short term space. This policy explains what personal data we collect, why, and the rights you have over it. Acasa is the data controller for personal data processed through the platform."
    ]
  },
  {
    t: "2. Data we collect",
    b: [
      "Account data: name, email address, phone number, company details, and password.",
      "Listing and verification data: property addresses, photographs, ownership or management documentation provided by landlords, and company registration details provided by brands.",
      "Transaction data: enquiries, messages, term summaries, agreed bookings, and fee records.",
      "Technical data: IP address, device and browser information, and usage analytics collected through cookies and similar technologies."
    ]
  },
  {
    t: "3. How we use your data",
    b: [
      "To operate the marketplace: publishing listings, routing enquiries, calculating licence fee estimates, recording agreed terms, and invoicing fees.",
      "To verify landlords and, where requested, brands, in order to keep the marketplace credible and reduce fraud.",
      "To communicate with you about your account, enquiries, and bookings, and, with your consent, to send relevant product updates.",
      "To improve the platform through aggregated, anonymised analytics."
    ]
  },
  {
    t: "4. Legal bases",
    b: [
      "We process data on the basis of contract performance (operating your account and bookings), legitimate interests (verification, fraud prevention, platform improvement), consent (marketing communications), and legal obligation (accounting and tax records)."
    ]
  },
  {
    t: "5. Sharing",
    b: [
      "When you send an enquiry or agree terms, relevant details are shared with the other party to the transaction; that is the purpose of the platform.",
      "We use service providers for hosting, analytics, email delivery, and payments, under contracts that restrict their use of your data.",
      "We do not sell personal data. We may disclose data where required by law."
    ]
  },
  {
    t: "6. Retention and security",
    b: [
      "Account and transaction records are retained while your account is active and for up to six years afterwards, in line with contractual and tax record keeping obligations. Verification documents are retained only as long as needed to evidence the check.",
      "Data is stored on secured infrastructure with access controls, encryption in transit, and audit logging."
    ]
  },
  {
    t: "7. Your rights",
    b: [
      "Under UK GDPR you may request access to, correction of, or deletion of your personal data, object to or restrict certain processing, request portability, and withdraw consent to marketing at any time.",
      "To exercise any right, contact us through the contact page. You may also lodge a complaint with the Information Commissioner's Office (ICO)."
    ]
  },
  {
    t: "8. Cookies and changes",
    b: [
      "We use essential cookies to run the platform and analytics cookies to understand usage. You can control non-essential cookies through your browser settings.",
      "We may update this policy from time to time; material changes will be notified through the platform."
    ]
  }
];

export default function PrivacyPage() {
  return (
    <div className="shell max-w-3xl py-14">
      <div className="eyebrow fade-up">Legal</div>
      <h1 className="fade-up fade-d1 mt-3 font-display text-5xl leading-tight text-ink" style={{ fontWeight: 600 }}>
        Privacy Policy
      </h1>
      <p className="fade-up fade-d2 mt-4 text-sm text-muted">
        Last updated: July 2026. This policy is written for a UK operated platform and should be
        reviewed by a solicitor before launch.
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
