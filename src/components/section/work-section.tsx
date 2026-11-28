"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { ChevronDown } from "lucide-react";

export default function WorkSection() {
  return (
    <Accordion
      type="multiple"
      defaultValue={DATA.work.map((w) => w.company)}
      className="w-full space-y-4"
    >
      {DATA.work.map((work) => (
        <AccordionItem
          key={work.company}
          value={work.company}
          className="rounded-lg border border-border bg-card/85 backdrop-blur-xs px-5 py-4"
        >
          <AccordionTrigger className="hover:no-underline p-0 cursor-pointer group [&>svg]:hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 w-full text-left">
              <div className="space-y-0.5">
                <div className="font-semibold text-foreground flex items-center gap-2">
                  <span>{work.role}</span>
                  <ChevronDown
                    className="size-3.5 text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180"
                    aria-hidden="true"
                  />
                </div>
                <div className="text-sm text-muted-foreground">
                  {work.company} &middot; {work.location}
                </div>
                {work.badges && work.badges.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {work.badges.map((badge) => (
                      <Badge
                        key={badge}
                        variant="outline"
                        className="text-[11px] font-mono font-normal border-border bg-background/60 text-muted-foreground px-2 py-0"
                      >
                        {badge}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
              <time className="text-xs font-mono tabular-nums text-muted-foreground shrink-0">
                {work.start}
                {work.end && work.end !== work.start ? ` – ${work.end}` : ""}
              </time>
            </div>
          </AccordionTrigger>
          <AccordionContent className="pt-3 pb-0">
            <ul className="space-y-1.5 text-sm text-muted-foreground border-t border-border/60 pt-3">
              {work.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-1.5 size-1.5 rounded-full bg-primary/80 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
