"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowFillButton } from "@/components/ui/arrow-fill-button";
import { Badge } from "@/components/ui/badge";
import { Icons } from "@/components/icons";
import { WazuhArchitectureDiagram } from "@/components/wazuh-architecture-diagram";
import type { ProjectItem } from "@/data/resume";
import { ChevronDown, FileText, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const detailsId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Fallback for browsers without native <dialog closedby="any"> (e.g. Safari)
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };

      let pressedOutside = false;
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
      };

      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      return () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }
  }, []);

  const openCaseStudy = () => {
    dialogRef.current?.showModal();
  };

  const closeCaseStudy = () => {
    dialogRef.current?.close();
  };

  const isCompleted = project.status === "Completed";
  const isInProgress = project.status === "In Progress";

  return (
    <article className="rounded-xl border border-border bg-card/85 backdrop-blur-xs p-6 transition-colors hover:border-foreground/25">
      <div className="flex flex-col gap-4">
        {isInProgress && (
          <div className="flex items-center justify-between gap-2 rounded-md border border-primary/40 bg-primary/10 px-3 py-1.5 text-xs font-mono text-primary">
            <span className="inline-flex items-center gap-2 font-semibold uppercase tracking-wider">
              <span
                className="size-2 rounded-full bg-primary motion-safe:animate-pulse"
                aria-hidden="true"
              />
              Work in Progress
            </span>
            <span className="text-[11px] text-muted-foreground">
              Target: {project.dates}
            </span>
          </div>
        )}

        {/* Header row */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-mono text-primary">{project.category}</span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <time className="font-mono text-muted-foreground tabular-nums">
                {project.dates}
              </time>
              <Badge
                variant="outline"
                className={cn(
                  "text-[11px] font-mono px-2 py-0 h-5",
                  isCompleted
                    ? "border-primary/40 text-primary bg-primary/10"
                    : "border-border text-muted-foreground bg-muted/40"
                )}
              >
                {project.status}
              </Badge>
            </div>
            <h3 className="text-lg font-semibold tracking-tight text-foreground">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Summary */}
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        {/* Technical highlights */}
        <div>
          <h4 className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-2">
            Technical Highlights
          </h4>
          <ul className="space-y-1.5 text-sm text-foreground/90">
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span
                  className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0"
                  aria-hidden="true"
                />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {project.technologies.map((tech) => (
            <Badge
              key={tech}
              variant="outline"
              className="text-[11px] font-mono font-normal border-border bg-background/60 text-muted-foreground px-2.5 py-0.5"
            >
              {tech}
            </Badge>
          ))}
        </div>

        {/* Inline expandable technical architecture & learnings */}
        {expanded && (
          <div
            id={detailsId}
            className="mt-1 pt-4 border-t border-border space-y-4 text-sm"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-primary">
                  Problem Statement
                </h4>
                <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
                  {project.problemStatement}
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-primary">
                  Architecture &amp; Methodology
                </h4>
                <p className="text-muted-foreground leading-relaxed text-xs sm:text-sm">
                  {project.architecture}
                </p>
              </div>
            </div>

            {project.hasArchitectureDiagram && <WazuhArchitectureDiagram />}

            <div className="space-y-1.5">
              <h4 className="font-mono text-[11px] uppercase tracking-wider text-primary">
                Challenges &amp; Learnings
              </h4>
              <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                {project.challengesAndLearnings.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-primary font-mono" aria-hidden="true">
                      -
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-border/60">
          {project.repoUrl ? (
            <ArrowFillButton
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={<Icons.github className="size-3.5" aria-hidden="true" />}
            >
              GitHub Repository
            </ArrowFillButton>
          ) : (
            <ArrowFillButton
              disabled
              title="Repository URL not yet linked"
              icon={<Icons.github className="size-3.5" aria-hidden="true" />}
            >
              GitHub Repository (Link Pending)
            </ArrowFillButton>
          )}

          {!project.hideCaseStudy &&
            (project.caseStudyUrl ? (
              <ArrowFillButton
                href={project.caseStudyUrl}
                target={
                  project.caseStudyUrl.startsWith("/") ? undefined : "_blank"
                }
                rel={
                  project.caseStudyUrl.startsWith("/")
                    ? undefined
                    : "noopener noreferrer"
                }
                icon={<FileText className="size-3.5" aria-hidden="true" />}
              >
                Read Case Study
              </ArrowFillButton>
            ) : (
              <ArrowFillButton
                onClick={openCaseStudy}
                icon={<FileText className="size-3.5" aria-hidden="true" />}
              >
                Read Case Study
              </ArrowFillButton>
            ))}

          {project.docsUrl && (
            <ArrowFillButton
              href={project.docsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Documentation
            </ArrowFillButton>
          )}

          <ArrowFillButton
            variant="surface"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls={detailsId}
            className="ml-auto"
            icon={
              <ChevronDown
                className={cn(
                  "size-3.5 transition-transform duration-200",
                  expanded && "rotate-180"
                )}
                aria-hidden="true"
              />
            }
          >
            {expanded ? "Hide Details" : "Architecture & Notes"}
          </ArrowFillButton>
        </div>
      </div>

      {/* Native accessible modal dialog for full case study view */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto w-[min(92vw,42rem)] max-h-[85dvh] overflow-y-auto rounded-xl border border-border bg-card p-6 text-foreground shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-primary">
              <span>{project.category}</span>
              <span className="text-border">/</span>
              <span className="text-muted-foreground">{project.dates}</span>
            </div>
            <h1 id={titleId} className="text-xl font-semibold tracking-tight">
              {project.title}
            </h1>
          </div>
          <button
            type="button"
            onClick={closeCaseStudy}
            aria-label="Close case study"
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm">
          <div className="space-y-1.5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-primary">
              Problem Statement
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {project.problemStatement}
            </p>
          </div>

          <div className="space-y-1.5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-primary">
              Architecture &amp; Methodology
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {project.architecture}
            </p>
          </div>

          {project.hasArchitectureDiagram && <WazuhArchitectureDiagram />}

          <div className="space-y-1.5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-primary">
              Key Implementation Details
            </h2>
            <ul className="space-y-1.5 text-muted-foreground">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-1.5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-primary">
              Challenges &amp; Learnings
            </h2>
            <ul className="space-y-1.5 text-muted-foreground">
              {project.challengesAndLearnings.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-primary font-mono" aria-hidden="true">
                    -
                  </span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-1.5 pt-2">
            {project.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="text-[11px] font-mono font-normal border-border bg-background/60 text-muted-foreground"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </dialog>
    </article>
  );
}
