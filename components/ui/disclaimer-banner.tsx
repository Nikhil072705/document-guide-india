import React from "react";
import { Info } from "lucide-react";

export function DisclaimerBanner() {
  return (
    <aside
      aria-label="Platform Disclaimer"
      className="bg-amber-50/90 border-b border-amber-200/80 px-4 py-2 text-xs text-amber-900"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
          <p className="leading-snug">
            <strong className="font-semibold">Independent Guidance Notice:</strong>{" "}
            DocumentGuide India is a citizen assistance platform and is{" "}
            <span className="underline decoration-amber-400 font-medium">not affiliated with any government agency</span>.
            Always cross-check final requirements on the linked official government portal.
          </p>
        </div>
        <a
          href="/about#disclaimer"
          className="shrink-0 text-amber-800 font-medium hover:underline text-[11px] hidden sm:inline-block"
        >
          Read Policy →
        </a>
      </div>
    </aside>
  );
}
