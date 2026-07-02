import Link from "next/link";

export default function NotFound() {
  return (
    <div className="shell py-24 text-center">
      <div className="font-mono text-sm text-estate">404</div>
      <h1 className="mt-3 font-display text-3xl tracking-tight text-ink" style={{ fontWeight: 700 }}>
        This space is not on the market
      </h1>
      <p className="mt-3 text-sm text-muted">The page you are looking for does not exist or has been taken down.</p>
      <Link href="/browse" className="btn-primary mt-7">Browse available spaces</Link>
    </div>
  );
}
