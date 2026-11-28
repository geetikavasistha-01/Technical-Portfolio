import type { Metadata } from "next";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import BlurFade from "@/components/magicui/blur-fade";
import { ArrowFillButton } from "@/components/ui/arrow-fill-button";
import { Icons } from "@/components/icons";
import { LXL_DFIR_001_REPORT } from "@/data/lxl-dfir-001-report";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "LXL-DFIR-001 — Digital Forensic Examination Report",
  description:
    "Full simulated DFIR examination report for LXL-DFIR-001 (Corporate Insider Data Transfer) by Aditya Pandey.",
};

export default function LxlDfirCaseStudyPage() {
  return (
    <main id="main-content" tabIndex={-1} className="space-y-8 focus:outline-none">
      <BlurFade delay={0.04}>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card/85 backdrop-blur-xs px-4 py-3">
          <ArrowFillButton
            href="/#projects"
            variant="surface"
            icon={<ArrowLeft className="size-3.5" aria-hidden="true" />}
          >
            Back to Portfolio
          </ArrowFillButton>
          <ArrowFillButton
            href="https://github.com/PaperHead01/LXL-DFIR-001"
            target="_blank"
            rel="noopener noreferrer"
            icon={<Icons.github className="size-3.5" aria-hidden="true" />}
          >
            GitHub Repository
          </ArrowFillButton>
        </div>
      </BlurFade>

      <BlurFade delay={0.08}>
        <article className="rounded-xl border border-border bg-card/90 backdrop-blur-xs p-6 sm:p-8">
          <div className="prose prose-sm sm:prose-base max-w-full dark:prose-invert prose-headings:tracking-tight prose-table:block prose-table:overflow-x-auto">
            <Markdown remarkPlugins={[remarkGfm]}>
              {LXL_DFIR_001_REPORT}
            </Markdown>
          </div>
        </article>
      </BlurFade>
    </main>
  );
}
