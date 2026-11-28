import { DATA } from "@/data/resume";
import { Award } from "lucide-react";

export default function AchievementsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <div className="space-y-1">
        <h2 className="text-xl font-bold tracking-tight">
          Achievements &amp; Certifications
        </h2>
      </div>
      <ul className="divide-y divide-border rounded-lg border border-border bg-card/40">
        {DATA.achievements.map((item) => (
          <li
            key={item.title}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 px-4 py-3 text-sm"
          >
            <div className="flex items-start sm:items-center gap-2.5">
              <Award
                className="size-4 text-primary shrink-0 mt-0.5 sm:mt-0"
                aria-hidden="true"
              />
              <div>
                <span className="font-medium text-foreground">{item.title}</span>
                <span className="text-muted-foreground"> — {item.issuer}</span>
              </div>
            </div>
            <time className="font-mono text-xs text-muted-foreground tabular-nums shrink-0 pl-6 sm:pl-0">
              {item.date}
            </time>
          </li>
        ))}
      </ul>
    </div>
  );
}
