"use client";

import { useEffect, useRef, useState } from "react";

type Turnstile = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string;
  remove: (id: string) => void;
};

declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let scriptPromise: Promise<void> | null = null;
function loadTurnstile(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  scriptPromise ??= new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      scriptPromise = null; // allow a retry on next mount
      reject(new Error("turnstile load failed"));
    };
    document.head.appendChild(s);
  });
  return scriptPromise;
}

/**
 * Cloudflare Turnstile check. Tokens are single-use: the parent resets it by
 * changing this component's `key` after every sign-in attempt.
 * `onToken` must be stable (e.g. a useState setter).
 */
export default function TurnstileWidget({
  siteKey,
  onToken,
}: {
  siteKey: string;
  onToken: (token: string | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let id: string | undefined;
    let cancelled = false;
    const fail = () => {
      onToken(null);
      setFailed(true);
    };
    loadTurnstile()
      .then(() => {
        if (cancelled || !ref.current || !window.turnstile) return;
        id = window.turnstile.render(ref.current, {
          sitekey: siteKey,
          callback: (token: string) => {
            setFailed(false);
            onToken(token);
          },
          "expired-callback": fail,
          "error-callback": fail,
        });
      })
      .catch(() => {
        if (!cancelled) fail();
      });
    return () => {
      cancelled = true;
      if (id) window.turnstile?.remove(id);
      onToken(null);
    };
  }, [siteKey, onToken]);

  return (
    <div role="region" aria-label="Security check" style={{ marginBottom: 12 }}>
      <div ref={ref} />
      {failed && (
        <p role="alert" style={{ fontSize: 12.5, color: "#c8151e", margin: "6px 0 0" }}>
          The security check failed or expired. Please try again or refresh the page.
        </p>
      )}
    </div>
  );
}
