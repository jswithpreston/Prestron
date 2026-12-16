"use client";

import { useEffect, useState } from "react";
import posthog from "posthog-js";

const CONSENT_KEY = "prestron-consent";

export default function CookieConsent() {
  const [consent, setConsent] = useState<"idle" | "accepted" | "declined">("idle");

  useEffect(() => {
    const stored = localStorage.getItem(CONSENT_KEY);
    if (stored === "accepted" || stored === "declined") {
      setConsent(stored as "accepted" | "declined");
    }
  }, []);

  const accept = () => {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setConsent("accepted");
    posthog.capture("cookie_consent_accepted");
  };

  const decline = () => {
    localStorage.setItem(CONSENT_KEY, "declined");
    setConsent("declined");
    posthog.reset();
  };

  if (consent !== "idle") return null;

  return (
    <div role="region" aria-label="Cookie notice" className="consent">
      <p>
        Prestron uses cookies to understand how this site is used.{" "}
        <a href="/privacy">Privacy</a>
      </p>
      <div className="consent__actions">
        <button className="consent__decline" onClick={decline}>
          Decline
        </button>
        <button className="consent__accept" onClick={accept}>
          Accept
        </button>
      </div>
    </div>
  );
}
