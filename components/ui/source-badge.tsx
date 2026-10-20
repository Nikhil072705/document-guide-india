import React from "react";
import { ExternalLink, ShieldCheck } from "lucide-react";

interface SourceBadgeProps {
  authority: string;
  url?: string;
  label?: string;
}

export function SourceBadge({
  authority,
  url,
  label = "Official Government Source",
}: SourceBadgeProps) {
  const content = (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-md font-medium">
      <ShieldCheck className="w-3.5 h-3.5 text-blue-700 shrink-0" />
      <span>{label}:</span>
      <span className="font-semibold text-slate-900">{authority}</span>
      {url && <ExternalLink className="w-3 h-3 text-slate-400 shrink-0 ml-0.5" />}
    </span>
  );

  if (url) {
    return (
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="hover:opacity-90 inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900 rounded-md"
        title={`Visit official government portal: ${url}`}
      >
        {content}
      </a>
    );
  }

  return content;
}
