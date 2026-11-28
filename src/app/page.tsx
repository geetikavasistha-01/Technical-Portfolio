import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Badge } from "@/components/ui/badge";
import { ArrowFillButton } from "@/components/ui/arrow-fill-button";
import { EmailButton } from "@/components/email-button";
import { Icons } from "@/components/icons";
import { TerminalInterests } from "@/components/terminal-interests";
import AchievementsSection from "@/components/section/achievements-section";
import ContactSection from "@/components/section/contact-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { DATA } from "@/data/resume";
import { Download, Eye, GraduationCap, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

export default function Page() {
  const githubUrl = DATA.contact.social.GitHub.url;
  const linkedinUrl = DATA.contact.social.LinkedIn.url;
  const htbUrl = DATA.contact.social.HackTheBox.url;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="min-h-dvh flex flex-col gap-16 relative focus:outline-none"
    >
      {/* Hero Section */}
      <section id="hero" className="space-y-6">
        <div className="space-y-4">
          {DATA.availability && (
            <BlurFade delay={BLUR_FADE_DELAY}>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-mono text-muted-foreground">
                <span
                  className="size-1.5 rounded-full bg-primary"
                  aria-hidden="true"
                />
                <span>{DATA.availability}</span>
              </div>
            </BlurFade>
          )}

          <div className="flex items-center gap-4 sm:gap-5">
            <BlurFade delay={BLUR_FADE_DELAY} className="shrink-0">
              <Image
                src="/luffy.jpg"
                alt={DATA.name}
                width={112}
                height={112}
                priority
                className="size-20 sm:size-24 md:size-28 rounded-lg border-2 border-primary/60 object-cover shadow-sm"
              />
            </BlurFade>

            <div className="space-y-2 min-w-0">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl text-foreground"
                yOffset={8}
                text={DATA.name}
              />
              <BlurFadeText
                delay={BLUR_FADE_DELAY * 2}
                className="font-mono font-semibold text-sm sm:text-base text-primary"
                yOffset={6}
                text={DATA.headline}
              />
            </div>
          </div>

          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <p className="text-foreground/90 font-medium max-w-2xl text-sm sm:text-base leading-relaxed">
              {DATA.description}
            </p>
          </BlurFade>

          {/* Primary Actions & Contact Links */}
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="inline-flex max-w-full flex-col gap-2.5 pt-1">
              {/* Row 1: Social media links only */}
              <div className="flex flex-wrap items-center gap-2">
                <EmailButton />
                {githubUrl ? (
                  <ArrowFillButton
                    size="xs"
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={<Icons.github className="size-3.5" aria-hidden="true" />}
                  >
                    GitHub
                  </ArrowFillButton>
                ) : (
                  <ArrowFillButton
                    size="xs"
                    disabled
                    title="GitHub profile URL pending"
                    icon={<Icons.github className="size-3.5" aria-hidden="true" />}
                  >
                    GitHub
                  </ArrowFillButton>
                )}
                {linkedinUrl ? (
                  <ArrowFillButton
                    size="xs"
                    href={linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={
                      <Icons.linkedin className="size-3.5" aria-hidden="true" />
                    }
                  >
                    LinkedIn
                  </ArrowFillButton>
                ) : (
                  <ArrowFillButton
                    size="xs"
                    disabled
                    title="LinkedIn profile URL pending"
                    icon={
                      <Icons.linkedin className="size-3.5" aria-hidden="true" />
                    }
                  >
                    LinkedIn
                  </ArrowFillButton>
                )}
                {htbUrl && (
                  <ArrowFillButton
                    size="xs"
                    href={htbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    icon={
                      <Icons.hackthebox
                        className="size-3.5"
                        aria-hidden="true"
                      />
                    }
                  >
                    Hack The Box
                  </ArrowFillButton>
                )}
              </div>

              {/* Row 2: Download Resume & Everything at a Glance matching Row 1 width */}
              <div className="grid w-full grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={DATA.resumeUrl}
                  download="Aditya_Pandey_Resume.pdf"
                  className="inline-flex h-9 w-full items-center justify-center gap-2 rounded-full border border-[#B7D894] bg-[#B7D894] px-4 text-xs font-mono font-semibold text-[#101211] transition-colors duration-200 hover:bg-[#c5e2a6] hover:border-[#c5e2a6] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Download className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
                <Link
                  href="/overview"
                  className="group inline-flex h-9 w-full items-center justify-center gap-2 rounded-full border border-[#B7D894] bg-[#B7D894] px-4 text-xs font-mono font-semibold text-[#101211] transition-colors duration-200 hover:bg-[#c5e2a6] hover:border-[#c5e2a6] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Eye className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>Everything at a Glance</span>
                  <ArrowUpRight
                    className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </BlurFade>
        </div>

        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <TerminalInterests />
        </BlurFade>
      </section>

      {/* Featured Projects (Most visually important section after Hero) */}
      <section id="projects">
        <ProjectsSection />
      </section>

      {/* Experience Section */}
      <section id="work" className="space-y-5">
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <h2 className="text-xl font-bold tracking-tight">Experience</h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 8}>
          <WorkSection />
        </BlurFade>
      </section>

      {/* Technical Skills Section */}
      <section id="skills" className="space-y-5">
        <BlurFade delay={BLUR_FADE_DELAY * 9}>
          <h2 className="text-xl font-bold tracking-tight">Technical Skills</h2>
        </BlurFade>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DATA.skillGroups.map((group, idx) => (
            <BlurFade
              key={group.title}
              delay={BLUR_FADE_DELAY * 10 + idx * 0.04}
            >
              <div className="h-full rounded-lg border border-border bg-card/85 backdrop-blur-xs p-4 space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-primary">
                  {group.title}
                </h3>
                <ul className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <li key={skill}>
                      <Badge
                        variant="outline"
                        className="text-xs font-normal border-border bg-background/60 text-foreground/90 px-2.5 py-0.5"
                      >
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="space-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <h2 className="text-xl font-bold tracking-tight">
            A little about me.
          </h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 12}>
          <div className="space-y-3.5 text-sm sm:text-base font-medium leading-relaxed text-foreground/90 rounded-xl border border-border bg-card/85 backdrop-blur-xs p-5">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-primary">
              {DATA.aboutTitle}
            </h3>
            {DATA.about.map((paragraph) => (
              <div
                key={paragraph}
                className="prose prose-sm sm:prose-base max-w-full dark:prose-invert prose-p:my-0 prose-strong:text-foreground prose-strong:font-semibold"
              >
                <Markdown>{paragraph}</Markdown>
              </div>
            ))}
          </div>
        </BlurFade>
      </section>

      {/* Education Section */}
      <section id="education" className="space-y-5">
        <BlurFade delay={BLUR_FADE_DELAY * 13}>
          <h2 className="text-xl font-bold tracking-tight">Education</h2>
        </BlurFade>
        <div className="space-y-3">
          {DATA.education.map((edu, index) => (
            <BlurFade
              key={edu.school}
              delay={BLUR_FADE_DELAY * 14 + index * 0.04}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-lg border border-border bg-card/40 px-4 py-3.5">
                <div className="flex items-start gap-3">
                  <GraduationCap
                    className="size-4 text-primary shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="space-y-0.5">
                    <h3 className="font-semibold text-sm sm:text-base text-foreground">
                      {edu.degree}
                    </h3>
                    <p className="text-sm text-muted-foreground">{edu.school}</p>
                  </div>
                </div>
                <div className="flex flex-row sm:flex-col sm:items-end justify-between gap-1 pl-7 sm:pl-0 shrink-0 text-xs font-mono tabular-nums text-muted-foreground">
                  <span>
                    {edu.start} – {edu.end}
                  </span>
                  <span className="text-primary">{edu.grade}</span>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* Achievements & Certifications */}
      <section id="achievements">
        <BlurFade delay={BLUR_FADE_DELAY * 15}>
          <AchievementsSection />
        </BlurFade>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <BlurFade delay={BLUR_FADE_DELAY * 16}>
          <ContactSection />
        </BlurFade>
      </section>
    </main>
  );
}
