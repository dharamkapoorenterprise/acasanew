"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/browse", label: "Browse spaces" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/list-your-space", label: "List your space" },
  { href: "/about", label: "About" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
      <div className="shell flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-xl font-800 tracking-tight text-ink" style={{ fontWeight: 700 }}>
          acasa<span className="text-estate">.</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-estate ${
                pathname === l.href ? "text-estate" : "text-ink/80"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="text-sm font-medium text-ink/80 hover:text-estate">
            Log in
          </Link>
          <Link href="/signup" className="btn-primary !px-5 !py-2">
            Sign up
          </Link>
        </div>

        <button
          className="rounded-md p-2 text-ink md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="border-t border-line bg-paper px-5 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-1 text-sm font-medium text-ink"
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-2 flex gap-3 border-t border-line pt-4">
              <Link href="/login" onClick={() => setOpen(false)} className="btn-ghost flex-1 !py-2">
                Log in
              </Link>
              <Link href="/signup" onClick={() => setOpen(false)} className="btn-primary flex-1 !py-2">
                Sign up
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
