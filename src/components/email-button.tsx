"use client";

import { useState } from "react";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

interface EmailButtonProps {
  className?: string;
}

export function EmailButton({ className }: EmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(DATA.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <div
      className={cn(
        "group relative inline-flex h-8 items-center overflow-hidden rounded-full border border-primary bg-primary text-xs font-medium text-white transition-colors duration-300 whitespace-nowrap",
        className
      )}
    >
      <a
        href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
          DATA.contact.email
        )}&su=${encodeURIComponent("Cybersecurity Opportunity – Aditya Pandey")}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Email ${DATA.contact.email}`}
        className="inline-flex h-full items-center gap-1.5 pl-3 pr-2 text-white hover:bg-white hover:text-primary transition-colors rounded-l-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Mail className="size-3.5 shrink-0" aria-hidden="true" />
        <span>Email</span>
        <span
          aria-hidden="true"
          className="inline-flex size-5 items-center justify-center rounded-full bg-white text-primary"
        >
          <ArrowRight className="size-3" />
        </span>
      </a>
      <span className="h-3.5 w-px bg-white/30" aria-hidden="true" />
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Copied email address" : "Copy email address"}
        title={copied ? "Copied!" : "Copy email address"}
        className="inline-flex h-full items-center gap-1 px-2.5 text-white hover:bg-white hover:text-primary transition-colors rounded-r-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        {copied ? (
          <>
            <Check className="size-3.5" aria-hidden="true" />
            <span className="text-[11px] font-mono">Copied!</span>
          </>
        ) : (
          <Copy className="size-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
