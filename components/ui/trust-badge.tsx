import React from "react";
import { VerificationStatus } from "@/types";
import { formatDate } from "@/lib/utils";

interface TrustBadgeProps {
  status: VerificationStatus;
  lastVerifiedAt?: string;
  showDate?: boolean;
}

export function TrustBadge({
  status,
  lastVerifiedAt,
  showDate = true,
}: TrustBadgeProps) {
  const config = {
    VERIFIED_RECENTLY: {
      label: "Verified recently",
      dotClass: "bg-emerald-500",
      containerClass: "trust-verified border",
    },
    VERIFICATION_DUE: {
      label: "Verification due",
      dotClass: "bg-amber-500",
      containerClass: "trust-due border",
    },
    VERIFICATION_REQUIRED: {
      label: "Verification required",
      dotClass: "bg-red-500",
      containerClass: "trust-required border",
    },
    SOURCE_UNAVAILABLE: {
      label: "Source re-verification pending",
      dotClass: "bg-slate-400",
      containerClass: "bg-slate-100 text-slate-700 border-slate-300 border",
    },
  }[status];

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.containerClass}`}
      title={lastVerifiedAt ? `Last verified: ${formatDate(lastVerifiedAt)}` : undefined}
    >
      <span className={`w-2 h-2 rounded-full ${config.dotClass} shrink-0`} />
      <span>{config.label}</span>
      {showDate && lastVerifiedAt && (
        <span className="opacity-80 ml-1 border-l border-current pl-1.5 text-[11px]">
          {formatDate(lastVerifiedAt)}
        </span>
      )}
    </div>
  );
}
