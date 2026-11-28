"use client";

import { useState } from "react";
import Image from "next/image";
import { FlickeringGrid } from "@/components/magicui/flickering-grid";
import { ArrowFillButton } from "@/components/ui/arrow-fill-button";
import { Icons } from "@/components/icons";
import { DATA } from "@/data/resume";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";

const EMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
  DATA.contact.email
)}&su=${encodeURIComponent("Cybersecurity Opportunity – Aditya Pandey")}`;

export default function ContactSection() {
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
    <div className="border border-primary/40 rounded-xl p-8 sm:p-10 relative overflow-hidden bg-contact-gradient text-white shadow-sm">
      <div className="pointer-events-none absolute inset-0 top-0 left-0 right-0 h-1/2 overflow-hidden">
        <FlickeringGrid
          className="h-full w-full opacity-20"
          squareSize={2}
          gridGap={3}
          color="#101211"
          maxOpacity={0.18}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>

      <div className="relative flex flex-col items-center gap-6 text-center">
        <div className="space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-white/90">
            CONTACT
          </p>
          <h2 className="text-3xl font-extrabold uppercase tracking-tight sm:text-4xl leading-tight text-white">
            HAVE A PROJECT?
            <br />
            LET&apos;S TALK.
          </h2>
        </div>

        <div className="flex w-full max-w-sm flex-col gap-3">
          {/* 1. Email me (with "CLICK TO CONNECT DIRECTLY" pointer arrow) */}
          <div className="relative">
            {/* Desktop right pointer (pointing left toward Email me) */}
            <div className="pointer-events-none hidden sm:flex items-center gap-2 absolute left-full top-1/2 -translate-y-1/2 ml-3">
              <Image
                src="/arrow.png"
                alt=""
                width={56}
                height={56}
                loading="lazy"
                aria-hidden="true"
                className="h-14 w-14 object-contain -scale-x-100 brightness-0 shrink-0"
              />
              <span className="font-mono text-xs font-bold uppercase tracking-wider leading-snug text-left text-white max-w-[115px]">
                CLICK TO CONNECT DIRECTLY
              </span>
            </div>

            {/* Mobile compact pointer above Email me */}
            <div className="flex sm:hidden items-center justify-center gap-2 mb-2.5">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-white">
                CLICK TO CONNECT DIRECTLY
              </span>
              <Image
                src="/arrow.png"
                alt=""
                width={40}
                height={40}
                loading="lazy"
                aria-hidden="true"
                className="h-10 w-10 object-contain rotate-90 brightness-0 shrink-0"
              />
            </div>

            <div className="group relative flex h-14 w-full items-center justify-between gap-3 overflow-hidden rounded-full border border-border/80 bg-background/95 pl-5 pr-2.5 text-left text-foreground transition-colors duration-300 hover:text-primary-foreground cursor-pointer">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-2.5 top-1/2 size-9 -translate-y-1/2 rounded-full bg-foreground transition-transform duration-500 ease-out group-hover:scale-[32]"
              />
              <a
                href={EMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Email me at ${DATA.contact.email}`}
                className="z-10 flex min-w-0 flex-1 items-center gap-3 focus-visible:outline-none after:absolute after:inset-0 after:z-10 after:rounded-full focus-visible:after:ring-2 focus-visible:after:ring-ring"
              >
                <Mail
                  className="size-4 text-primary shrink-0"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex flex-col">
                  <span className="text-sm font-semibold leading-tight">
                    Email me
                  </span>
                  <span className="truncate text-xs font-mono opacity-80">
                    {DATA.contact.email}
                  </span>
                </div>
              </a>
              <div className="relative z-20 pointer-events-none flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={
                    copied ? "Copied email address" : "Copy email address"
                  }
                  title={copied ? "Copied!" : "Copy email address"}
                  className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-border bg-card/90 px-2.5 py-1 text-foreground hover:border-foreground/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {copied ? (
                    <>
                      <Check
                        className="size-3.5 text-primary"
                        aria-hidden="true"
                      />
                      <span className="text-[11px] font-mono text-primary">
                        Copied!
                      </span>
                    </>
                  ) : (
                    <Copy className="size-3.5" aria-hidden="true" />
                  )}
                </button>
                <span
                  aria-hidden="true"
                  className="pointer-events-none flex size-9 items-center justify-center rounded-full bg-primary/15 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white"
                >
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </div>

          {/* 2. Connect on LinkedIn */}
          <ArrowFillButton
            href="https://www.linkedin.com/in/adityapandey0805/"
            target="_blank"
            rel="noopener noreferrer"
            variant="surface"
            size="lg"
            icon={
              <Icons.linkedin
                className="size-4 text-primary"
                aria-hidden="true"
              />
            }
          >
            Connect on LinkedIn
          </ArrowFillButton>

          {/* 3. Explore my GitHub */}
          <ArrowFillButton
            href="https://github.com/PaperHead01"
            target="_blank"
            rel="noopener noreferrer"
            variant="surface"
            size="lg"
            icon={
              <Icons.github
                className="size-4 text-primary"
                aria-hidden="true"
              />
            }
          >
            Explore my GitHub
          </ArrowFillButton>
        </div>
      </div>
    </div>
  );
}
