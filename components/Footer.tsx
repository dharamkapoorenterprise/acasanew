import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-card text-ink">
      <div className="shell grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="font-display text-2xl tracking-tight" style={{ fontWeight: 700 }}>
            acasa<span className="text-estate">.</span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
            The marketplace for short term commercial space. Vacant units become revenue; brands get
            physical presence without a five year lease.
          </p>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-estate">For brands</div>
          <ul className="mt-4 space-y-2.5 text-sm text-ink/75">
            <li><Link className="hover:text-estate" href="/browse">Browse spaces</Link></li>
            <li><Link className="hover:text-estate" href="/how-it-works">How booking works</Link></li>
            <li><Link className="hover:text-estate" href="/dashboard/brand">Brand dashboard</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-estate">For landlords</div>
          <ul className="mt-4 space-y-2.5 text-sm text-ink/75">
            <li><Link className="hover:text-estate" href="/list-your-space">List your space</Link></li>
            <li><Link className="hover:text-estate" href="/how-it-works#landlords">How letting works</Link></li>
            <li><Link className="hover:text-estate" href="/dashboard/landlord">Landlord dashboard</Link></li>
          </ul>
        </div>

        <div>
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-estate">Company</div>
          <ul className="mt-4 space-y-2.5 text-sm text-ink/75">
            <li><Link className="hover:text-estate" href="/about">About Acasa</Link></li>
            <li><Link className="hover:text-estate" href="/contact">Contact</Link></li>
            <li><Link className="hover:text-estate" href="/terms">Terms and Conditions</Link></li>
            <li><Link className="hover:text-estate" href="/privacy">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-muted/70 sm:flex-row sm:items-center sm:justify-between">
          <span>Copyright {new Date().getFullYear()} Acasa. All rights reserved.</span>
          <span className="font-mono">London, United Kingdom</span>
        </div>
      </div>
    </footer>
  );
}
