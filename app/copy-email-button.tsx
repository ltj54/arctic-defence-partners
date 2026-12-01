"use client";

import { useEffect, useState } from "react";

export default function CopyEmailButton({ email, name }: Readonly<{ email: string; name: string }>) {
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!message) return;

    const timeout = window.setTimeout(() => setMessage(""), 4000);
    return () => window.clearTimeout(timeout);
  }, [message]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Kopiert");
    } catch {
      setMessage("Marker adressen og kopier den manuelt.");
    }
  }

  return (
    <>
      <button
        className="copy-email"
        type="button"
        onClick={copyEmail}
        aria-label={`Kopier e-postadressen til ${name}`}
        title="Kopier e-post"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <rect x="8" y="8" width="12" height="12" rx="2" />
          <path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" />
        </svg>
      </button>
      <output className="copy-email-status">{message}</output>
    </>
  );
}
