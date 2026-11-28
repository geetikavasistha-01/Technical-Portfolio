import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import { OverviewPrintButton } from "@/components/overview-print-button";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  Briefcase,
  Cpu,
  FileSearch,
  FolderGit2,
  GraduationCap,
  Mail,
  MapPin,
  Monitor,
  Network,
  ShieldCheck,
  Terminal,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Everything at a Glance",
  description:
    "Single-page editorial snapshot of Aditya Pandey's cybersecurity experience, DFIR & SIEM projects, technical skills, education, and certifications.",
};

const EXPERTISE_AREAS = [
  { label: "Security Operations and SIEM", note: null },
  { label: "Digital Forensics and Incident Response", note: null },
  { label: "Vulnerability Assessment", note: null },
  { label: "Network Security", note: null },
  { label: "Windows and Linux Investigation", note: null },
  { label: "AI and Agent Security", note: "learning / exploration" },
] as const;

const OVERVIEW_SKILLS = [
  {
    category: "SIEM and Security Operations",
    icon: ShieldCheck,
    items: [
      "Wazuh SIEM",
      "Windows Security/System Log Analysis",
      "Linux Syslog",
      "Incident Triage",
      "Alert Analysis",
      "MITRE ATT&CK",
      "False Positive Reduction",
    ],
  },
  {
    category: "Digital Forensics",
    icon: FileSearch,
    items: [
      "FTK Imager",
      "Autopsy / Sleuth Kit",
      "Volatility 3",
      "Plaso",
      "python-evtx",
      "regipy",
      "NTFS ($MFT, $UsnJrnl)",
      "ShellBags",
      "Chain of Custody",
    ],
  },
  {
    category: "Network Security",
    icon: Network,
    items: [
      "Wireshark / tshark",
      "Nmap",
      "Metasploit",
      "OWASP Top 10",
      "Firewalls",
      "VPN",
      "IDS/IPS",
      "TCP/IP, DNS, DHCP, HTTP/HTTPS",
    ],
  },
  {
    category: "Operating Systems",
    icon: Monitor,
    items: ["Windows 10/11", "Linux (Ubuntu)", "Active Directory"],
  },
  {
    category: "Programming and Scripting",
    icon: Terminal,
    items: ["Python", "Bash", "Git", "ServiceNow / Jira"],
  },
] as const;

export default function OverviewPage() {
  const githubUrl = DATA.contact.social.GitHub.url;
  const linkedinUrl = DATA.contact.social.LinkedIn.url;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="space-y-5 focus:outline-none print:space-y-0"
    >
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-card/85 backdrop-blur-xs px-4 py-2.5 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-foreground hover:text-primary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to Portfolio
        </Link>
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline text-[11px] font-mono text-muted-foreground">
            Editorial Snapshot &middot; Print-ready A4
          </span>
          <OverviewPrintButton />
        </div>
      </div>

      {/* Editorial Paper Surface */}
      <article className="overview-sheet border border-[#d6d0c4] bg-[#faf8f4] text-[#141615] shadow-xl print:border-0 print:shadow-none">
        {/* Top Accent Rule */}
        <div className="h-1.5 w-full bg-[#e06d2b]" aria-hidden="true" />

        {/* Header */}
        <header className="border-b border-[#dcd6ca] px-6 py-6 sm:px-8 print:px-5 print:py-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#b84a14] font-semibold">
                <span>Everything at a Glance</span>
                <span aria-hidden="true">/</span>
                <span>Security Engineer Profile</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111312] print:text-2xl">
                {DATA.name}
              </h1>
              <p className="font-mono text-xs sm:text-sm font-semibold text-[#b84a14]">
                Cybersecurity | SOC Operations | Digital Forensics &amp; Incident
                Response
              </p>
              <p className="inline-flex items-center gap-1.5 text-xs text-[#4a504d]">
                <MapPin className="size-3.5 text-[#e06d2b]" aria-hidden="true" />
                <span>{DATA.location}</span>
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:self-center">
              <Image
                src="/overview-avatar.jpg"
                alt={DATA.name}
                width={80}
                height={80}
                priority
                className="size-16 sm:size-20 border-2 border-[#141615] object-cover print:size-16"
              />
            </div>
          </div>
        </header>

        {/* Two-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 print:grid-cols-12">
          {/* Left Column */}
          <aside className="md:col-span-5 print:col-span-5 border-b md:border-b-0 md:border-r print:border-b-0 print:border-r border-[#dcd6ca] bg-[#f4f1ea] px-6 py-6 sm:px-7 space-y-6 print:px-4 print:py-4 print:space-y-4">
            {/* About */}
            <section className="space-y-2">
              <h2 className="flex items-center gap-2 border-b border-[#dcd6ca] pb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#141615]">
                <span className="size-2 bg-[#e06d2b]" aria-hidden="true" />
                About
              </h2>
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#2d3230] print:text-[11px] print:leading-snug">
                Curious about what happens beneath the surface of everyday
                software, machines, and background systems—where they break and
                how weaknesses can be exploited. Focused on vulnerability
                investigation, digital forensics, and exploring security
                challenges in <strong>AI systems and autonomous agents</strong>.
              </p>
            </section>

            {/* Areas of Expertise */}
            <section className="space-y-2.5">
              <h2 className="flex items-center gap-2 border-b border-[#dcd6ca] pb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#141615]">
                <Cpu className="size-3.5 text-[#e06d2b]" aria-hidden="true" />
                Areas of Expertise
              </h2>
              <ul className="space-y-1.5 text-xs sm:text-[13px] text-[#1f2321] print:text-[11px] print:space-y-1">
                {EXPERTISE_AREAS.map((area) => (
                  <li key={area.label} className="flex items-start gap-2">
                    <span
                      className="mt-1.5 size-1.5 shrink-0 bg-[#e06d2b]"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="font-medium">{area.label}</span>
                      {area.note && (
                        <span className="ml-1.5 font-mono text-[10px] text-[#8a3a12] bg-[#e06d2b]/12 px-1.5 py-0.5">
                          {area.note}
                        </span>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Technical Skills */}
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 border-b border-[#dcd6ca] pb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#141615]">
                <Terminal
                  className="size-3.5 text-[#e06d2b]"
                  aria-hidden="true"
                />
                Technical Skills
              </h2>
              <div className="space-y-2.5 print:space-y-2">
                {OVERVIEW_SKILLS.map((group) => {
                  const Icon = group.icon;
                  return (
                    <div key={group.category} className="space-y-1">
                      <h3 className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#141615] print:text-[10px]">
                        <Icon
                          className="size-3 text-[#b84a14] shrink-0"
                          aria-hidden="true"
                        />
                        {group.category}
                      </h3>
                      <p className="text-xs leading-relaxed text-[#3a403d] print:text-[10.5px] print:leading-snug">
                        {group.items.join(" · ")}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Contact */}
            <section className="space-y-2.5">
              <h2 className="flex items-center gap-2 border-b border-[#dcd6ca] pb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#141615]">
                <Mail className="size-3.5 text-[#e06d2b]" aria-hidden="true" />
                Contact
              </h2>
              <ul className="space-y-1.5 text-xs print:text-[10.5px]">
                <li>
                  <a
                    href={`mailto:${DATA.contact.email}`}
                    className="inline-flex items-center gap-2 font-mono text-[#141615] hover:text-[#b84a14] transition-colors"
                  >
                    <Mail
                      className="size-3.5 text-[#e06d2b] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{DATA.contact.email}</span>
                  </a>
                </li>
                {linkedinUrl && (
                  <li>
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-mono text-[#141615] hover:text-[#b84a14] transition-colors"
                    >
                      <Icons.linkedin
                        className="size-3.5 text-[#e06d2b] shrink-0"
                        aria-hidden="true"
                      />
                      <span>linkedin.com/in/adityapandey0805</span>
                      <ArrowUpRight
                        className="size-3 opacity-60 group-hover:opacity-100 transition-opacity print:hidden"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )}
                {githubUrl && (
                  <li>
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 font-mono text-[#141615] hover:text-[#b84a14] transition-colors"
                    >
                      <Icons.github
                        className="size-3.5 text-[#e06d2b] shrink-0"
                        aria-hidden="true"
                      />
                      <span>github.com/PaperHead01</span>
                      <ArrowUpRight
                        className="size-3 opacity-60 group-hover:opacity-100 transition-opacity print:hidden"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )}
              </ul>
            </section>
          </aside>

          {/* Right Column */}
          <div className="md:col-span-7 print:col-span-7 px-6 py-6 sm:px-8 space-y-6 print:px-5 print:py-4 print:space-y-4">
            {/* Experience */}
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 border-b border-[#dcd6ca] pb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#141615]">
                <Briefcase
                  className="size-3.5 text-[#e06d2b]"
                  aria-hidden="true"
                />
                Experience
              </h2>
              <div className="space-y-4 print:space-y-2.5">
                {DATA.work.map((job) => (
                  <div
                    key={job.company}
                    className="border-l-2 border-[#e06d2b] pl-3.5 space-y-1"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#111312] print:text-xs">
                        {job.role}
                      </h3>
                      <time className="font-mono text-[11px] text-[#555c58] tabular-nums">
                        {job.start}
                        {job.end && job.end !== job.start
                          ? ` – ${job.end}`
                          : ""}
                      </time>
                    </div>
                    <p className="text-xs font-medium text-[#b84a14] print:text-[11px]">
                      {job.company} &middot; {job.location}
                    </p>
                    <ul className="space-y-1 pt-0.5 text-xs text-[#2d3230] print:text-[10.5px] print:leading-snug">
                      {job.responsibilities.map((resp) => (
                        <li key={resp} className="flex items-start gap-2">
                          <span
                            className="text-[#e06d2b] font-mono"
                            aria-hidden="true"
                          >
                            &ndash;
                          </span>
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* Featured Projects */}
            <section className="space-y-3">
              <h2 className="flex items-center gap-2 border-b border-[#dcd6ca] pb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#141615]">
                <FolderGit2
                  className="size-3.5 text-[#e06d2b]"
                  aria-hidden="true"
                />
                Featured Projects
              </h2>
              <div className="space-y-3.5 print:space-y-2.5">
                {DATA.projects.map((project) => {
                  const isWip = project.status === "In Progress";
                  return (
                    <div
                      key={project.id}
                      className="border-l-2 border-[#141615]/25 pl-3.5 space-y-1"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm font-bold text-[#111312] print:text-xs">
                            {project.title}
                          </h3>
                          <span
                            className={
                              isWip
                                ? "font-mono text-[10px] font-semibold uppercase px-1.5 py-0.5 bg-[#f59e0b]/20 text-[#92400e] border border-[#f59e0b]/40"
                                : "font-mono text-[10px] font-semibold uppercase px-1.5 py-0.5 bg-[#141615]/8 text-[#141615] border border-[#141615]/20"
                            }
                          >
                            {isWip ? "Work in Progress" : project.status}
                          </span>
                        </div>
                        <div className="flex items-center gap-2.5">
                          {project.caseStudyUrl && (
                            <Link
                              href={project.caseStudyUrl}
                              className="inline-flex items-center gap-0.5 font-mono text-[11px] font-medium text-[#b84a14] hover:underline print:hidden"
                            >
                              Report
                              <ArrowUpRight
                                className="size-3"
                                aria-hidden="true"
                              />
                            </Link>
                          )}
                          {project.repoUrl && (
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#141615] hover:text-[#b84a14] hover:underline transition-colors"
                            >
                              <Icons.github
                                className="size-3"
                                aria-hidden="true"
                              />
                              <span>GitHub</span>
                              <ArrowUpRight
                                className="size-3 print:hidden"
                                aria-hidden="true"
                              />
                            </a>
                          )}
                        </div>
                      </div>
                      <p className="text-xs leading-relaxed text-[#2d3230] print:text-[10.5px] print:leading-snug">
                        {project.description}
                      </p>
                      <p className="font-mono text-[10.5px] text-[#555c58] print:text-[9.5px]">
                        {project.technologies.join(" · ")}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Education */}
            <section className="space-y-2.5">
              <h2 className="flex items-center gap-2 border-b border-[#dcd6ca] pb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#141615]">
                <GraduationCap
                  className="size-3.5 text-[#e06d2b]"
                  aria-hidden="true"
                />
                Education
              </h2>
              <div className="space-y-2 print:space-y-1.5">
                {DATA.education.map((edu) => (
                  <div
                    key={edu.school}
                    className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5"
                  >
                    <div>
                      <h3 className="text-xs sm:text-[13px] font-bold text-[#111312] print:text-[11px]">
                        {edu.degree}
                      </h3>
                      <p className="text-xs text-[#4a504d] print:text-[10.5px]">
                        {edu.school}
                      </p>
                    </div>
                    <div className="font-mono text-[11px] text-[#555c58] sm:text-right shrink-0 print:text-[10px]">
                      <span>
                        {edu.start}–{edu.end}
                      </span>
                      <span className="ml-2 font-semibold text-[#b84a14]">
                        {edu.grade}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Achievements & Certifications */}
            <section className="space-y-2">
              <h2 className="flex items-center gap-2 border-b border-[#dcd6ca] pb-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#141615]">
                <Award
                  className="size-3.5 text-[#e06d2b]"
                  aria-hidden="true"
                />
                Achievements &amp; Certifications
              </h2>
              <ul className="space-y-1 text-xs text-[#2d3230] print:text-[10.5px]">
                {DATA.achievements.map((item) => (
                  <li
                    key={item.title}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <span>
                      <span className="font-semibold text-[#111312]">
                        {item.title}
                      </span>{" "}
                      &mdash; {item.issuer}
                    </span>
                    <time className="font-mono text-[11px] text-[#555c58] tabular-nums">
                      {item.date}
                    </time>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </article>
    </main>
  );
}
