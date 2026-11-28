"use client";

import { Printer } from "lucide-react";

export function OverviewPrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-md border border-primary bg-primary px-3.5 py-1.5 text-xs font-mono font-semibold text-white transition-colors hover:bg-primary/90 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <Printer className="size-3.5" aria-hidden="true" />
      Download as PDF
    </button>
  );
}
