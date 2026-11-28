import BlurFade from "@/components/magicui/blur-fade";
import { ProjectCard } from "@/components/project-card";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <BlurFade delay={BLUR_FADE_DELAY * 5}>
        <div className="space-y-1.5">
          <p className="font-mono text-xs uppercase tracking-wider text-primary">
            01 // Featured Work
          </p>
          <h2 className="text-2xl font-bold tracking-tight">
            Security Labs &amp; Investigations
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Hands-on digital forensics examinations and centralized SIEM
            monitoring environments built and documented end to end.
          </p>
        </div>
      </BlurFade>
      <div className="flex flex-col gap-5">
        {DATA.projects.map((project, id) => (
          <BlurFade
            key={project.id}
            delay={BLUR_FADE_DELAY * 6 + id * 0.05}
          >
            <ProjectCard project={project} />
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
