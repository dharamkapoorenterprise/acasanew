import ContactForm from "@/components/ContactForm";

export const metadata = { title: "Contact | Acasa" };

export default function ContactPage() {
  return (
    <div className="shell grid max-w-4xl gap-10 py-14 md:grid-cols-2">
      <div>
        <div className="eyebrow">Contact</div>
        <h1 className="mt-3 font-display text-3xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
          Talk to Acasa
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted">
          Questions about a listing, verification, fees, or a deal already in motion. Landlords
          with multiple units can also ask about portfolio onboarding.
        </p>
        <p className="mt-4 font-mono text-sm text-ink">hello@acasa.example</p>
        <p className="mt-1 font-mono text-sm text-muted">London, United Kingdom</p>
      </div>
      <ContactForm />
    </div>
  );
}
