import { Suspense } from "react";
import BrowseClient from "@/components/BrowseClient";

export const metadata = { title: "Browse spaces | Acasa" };

export default function BrowsePage() {
  return (
    <Suspense fallback={<div className="shell py-16 text-sm text-muted">Loading spaces...</div>}>
      <BrowseClient />
    </Suspense>
  );
}
