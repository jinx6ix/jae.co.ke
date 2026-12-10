"use client";

import { useEffect, useRef } from "react";
import { Newspaper } from "lucide-react";
import { useConsent } from "@/lib/use-consent";

interface PreferredSourceClient {
  init: (options: {
    theme?: "light" | "dark";
    lang?: string;
  }) => void;

  addPreferredSource: () => void;
}

interface GooglePreferredSourceProps {
  theme?: "light" | "dark";
  lang?: string;
}

declare global {
  interface Window {
    PREFERRED_SOURCE?: Array<
      (preferredSource: PreferredSourceClient) => void
    >;
  }
}

export function GooglePreferredSource({
  theme = "light",
  lang = "en",
}: GooglePreferredSourceProps) {
  // Hide while the cookie consent banner is showing — this button
  // sits at bottom-right (right-5 bottom-24) and would overlap the
  // banner's action buttons.
  const consent = useConsent();
  const preferredSourceRef = useRef<PreferredSourceClient | null>(null);

  useEffect(() => {
    const register = (
      preferredSource: PreferredSourceClient
    ) => {
      preferredSource.init({
        theme,
        lang,
      });
      preferredSourceRef.current = preferredSource;
    };

    /*
     * Google Preferred Sources exposes a callback queue.
     *
     * If Google's library has not loaded yet, this callback
     * waits in the queue.
     */
    if (!window.PREFERRED_SOURCE) {
      window.PREFERRED_SOURCE = [];
    }

    window.PREFERRED_SOURCE.push(register);
  }, [theme, lang]);

  if (consent === null) return null;

  return (
    <button
      id="google-preferred-source-button"
      type="button"
      onClick={() => preferredSourceRef.current?.addPreferredSource()}
      aria-label="Add JaeTravel Expeditions as a Preferred Source"
      title="Add JaeTravel Expeditions as a Preferred Source"
      className="
        fixed
        right-5
        bottom-24
        z-[9999]

        flex
        h-12
        w-12
        items-center
        justify-center

        rounded-full
        border
        border-border
        bg-background
        text-foreground

        shadow-lg

        cursor-pointer

        transition-all
        duration-200

        hover:scale-110
        hover:bg-accent
        hover:text-accent-foreground
        hover:shadow-xl

        active:scale-95

        focus:outline-none
        focus-visible:ring-2
        focus-visible:ring-primary
        focus-visible:ring-offset-2
      "
    >
      <Newspaper
        className="h-5 w-5"
        strokeWidth={2}
        aria-hidden="true"
      />
    </button>
  );
}