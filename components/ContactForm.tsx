"use client";

import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email || !message) {
      setError("Add your name, email, and a message so we can come back to you.");
      return;
    }
    setError("");
    setSent(true);
  }

  if (sent) {
    return (
      <div className="h-fit rounded-xl border border-estate bg-estate-light p-8">
        <div className="font-display text-lg font-semibold text-ink">Message sent</div>
        <p className="mt-2 text-sm leading-relaxed text-ink/80">
          Thanks, {name.split(" ")[0]}. The team replies to every message, usually within one
          working day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="h-fit rounded-xl border border-line bg-card p-6">
      <label className="block text-xs font-semibold text-ink" htmlFor="c-name">Name</label>
      <input id="c-name" className="field mt-1.5" value={name} onChange={(e) => setName(e.target.value)} />

      <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="c-email">Email</label>
      <input id="c-email" type="email" className="field mt-1.5" value={email} onChange={(e) => setEmail(e.target.value)} />

      <label className="mt-4 block text-xs font-semibold text-ink" htmlFor="c-msg">Message</label>
      <textarea id="c-msg" rows={5} className="field mt-1.5" value={message} onChange={(e) => setMessage(e.target.value)} />

      {error && <p className="mt-3 rounded-lg bg-saffron-light px-4 py-2.5 text-sm text-ink" role="alert">{error}</p>}

      <button type="submit" className="btn-primary mt-5 w-full">Send message</button>
    </form>
  );
}
