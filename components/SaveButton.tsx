"use client";

import { useEffect, useState } from "react";
import { getSaved, toggleSaved } from "@/lib/store";

export default function SaveButton({ listingId }: { listingId: string }) {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setSaved(getSaved().includes(listingId));
  }, [listingId]);

  function onToggle() {
    const next = toggleSaved(listingId);
    setSaved(next.includes(listingId));
  }

  return (
    <button onClick={onToggle} className={saved ? "btn-primary !px-5 !py-2" : "btn-ghost !px-5 !py-2"}>
      <svg width="15" height="15" viewBox="0 0 24 24" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2">
        <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
      </svg>
      {saved ? "Saved" : "Save space"}
    </button>
  );
}
