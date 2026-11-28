import { Icons } from "@/components/icons";
import { HomeIcon, ShieldIcon, TerminalIcon } from "lucide-react";

export interface SkillGroup {
  title: string;
  items: readonly string[];
}

export interface WorkItem {
  company: string;
  role: string;
  location: string;
  badges?: readonly string[];
  start: string;
  end?: string;
  responsibilities: readonly string[];
}

export interface EducationItem {
  school: string;
  degree: string;
  start: string;
  end: string;
  grade: string;
}

export interface AchievementItem {
  title: string;
  issuer: string;
  date: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  dates: string;
  status: "Completed" | "In Progress" | "Planned";
  description: string;
  problemStatement: string;
  architecture: string;
  hasArchitectureDiagram?: boolean;
  technologies: readonly string[];
  highlights: readonly string[];
  challengesAndLearnings: readonly string[];
  repoUrl: string;
  caseStudyUrl: string;
  docsUrl: string;
  hideCaseStudy?: boolean;
}

const CONTACT_EMAIL = "adityapandey01@protonmail.com";

export const DATA = {
  name: "Aditya Pandey",
  initials: "AP",
  avatarUrl: "",
  headline: "Cybersecurity | SOC Operations | Digital Forensics",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  location: "Delhi-NCR, India",
  locationLink:
    "https://www.google.com/maps/search/?api=1&query=Delhi-NCR%2C+India",
  description:
    "I'm a Computer Science graduate specializing in Cybersecurity, interested in security operations, digital forensics, vulnerability assessment and infrastructure security. I enjoy investigating technical problems, analyzing system behavior and building practical security labs.",
  availability: null as string | null,
  resumeUrl: "/Aditya%20Pandey%20Resume.pdf",
  terminalInterests: [
    "SIEM Monitoring",
    "Digital Forensics",
    "Incident Response",
    "Network Security",
  ],
  aboutTitle: "WHY I CHOSE CYBERSECURITY",
  about: [
    "I've always been curious about what happens beneath the surface of the technology we use every day. The software we rely on, the machines we interact with, and the systems running quietly in the background — I find myself wondering where they can break, what can go wrong, and how someone might exploit those weaknesses.",
    "That curiosity is what drew me towards cybersecurity. I enjoy looking for vulnerabilities in everyday software and systems, understanding how they behave under unexpected conditions, and investigating the flaws that often go unnoticed.",
    "My interests are now expanding into a new frontier: **AI security**. As AI systems and autonomous agents become part of everyday workflows, I want to understand how they can be manipulated, where their vulnerabilities lie, and how we can build systems that are secure, reliable, and resilient.",
    "**I want to be on the side that questions technology, finds what can go wrong, and works towards making it safer.**",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#projects", icon: TerminalIcon, label: "Projects" },
    { href: "/#skills", icon: ShieldIcon, label: "Skills" },
  ],
  contact: {
    email: CONTACT_EMAIL,
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/PaperHead01",
        icon: Icons.github,
        dockIcon: "/github.png",
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/adityapandey0805/",
        icon: Icons.linkedin,
        dockIcon: "/linkedin%20icon.png",
        navbar: true,
      },
      HackTheBox: {
        name: "Hack The Box",
        url: "https://app.hackthebox.com/users/2606962?profile-top-tab=machines&ownership-period=1M&profile-bottom-tab=prolabs",
        icon: Icons.hackthebox,
        dockIcon: "/htb.jpeg",
        navbar: true,
      },
      email: {
        name: "Email",
        url: `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(
          CONTACT_EMAIL
        )}&su=${encodeURIComponent("Cybersecurity Opportunity – Aditya Pandey")}`,
        icon: Icons.email,
        dockIcon: "/email.png",
        navbar: true,
      },
    },
  },
  skillGroups: [
    {
      title: "Security Operations & SIEM",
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
      title: "Digital Forensics & Incident Response",
      items: [
        "FTK Imager",
        "Autopsy / Sleuth Kit",
        "Volatility 3",
        "Plaso",
        "python-evtx",
        "regipy",
        "NTFS Forensics",
        "$MFT and $UsnJrnl",
        "ShellBags",
        "Chain of Custody",
      ],
    },
    {
      title: "Security & Network Analysis",
      items: [
        "Wireshark / tshark",
        "Nmap",
        "Metasploit",
        "Apache JMeter",
        "OWASP Top 10",
        "Firewalls",
        "VPN",
        "IDS/IPS",
        "TCP/IP",
        "DNS",
        "DHCP",
        "HTTP/HTTPS",
      ],
    },
    {
      title: "Systems, ITSM & Scripting",
      items: [
        "Windows 10/11",
        "Linux (Ubuntu)",
        "Active Directory",
        "ServiceNow / Jira",
        "Python",
        "Bash",
        "Git",
      ],
    },
  ] satisfies readonly SkillGroup[],
  work: [
    {
      company: "SRMIST Delhi-NCR × Name2Brands",
      role: "Vulnerability Tester",
      location: "Ghaziabad, India",
      badges: ["Vulnerability Assessment", "Application Security"],
      start: "2025",
      end: "2025",
      responsibilities: [
        "Conducted vulnerability assessments on institutional web applications.",
        "Audited authentication flows, input validation and session management.",
        "Evaluated vulnerabilities against OWASP Top 10 standards.",
        "Prepared technical assessment reports with vulnerability impact, CVSS severity ratings and proof-of-concept steps.",
        "Collaborated with developers to verify patches.",
      ],
    },
    {
      company: "India Meteorological Department (IMD)",
      role: "Cybersecurity Intern",
      location: "Delhi, India",
      badges: ["Infrastructure Resilience", "Security Monitoring"],
      start: "June 2024",
      end: "July 2024",
      responsibilities: [
        "Designed and executed load and stress testing scenarios using Apache JMeter.",
        "Evaluated infrastructure resilience under simulated high-concurrency traffic.",
        "Analyzed OWASP Top 10 attack vectors.",
        "Established security monitoring baselines and defensive logging requirements.",
      ],
    },
  ] satisfies readonly WorkItem[],
  projects: [
    {
      id: "lxl-dfir-001",
      title: "LXL-DFIR-001 — Simulated DFIR Examination",
      category: "Digital Forensics & Incident Response",
      dates: "Nov 2026",
      status: "Completed",
      description:
        "An end-to-end digital forensic examination involving a simulated insider-exfiltration case in a Windows 11 environment.",
      problemStatement:
        "Reconstruct a suspected insider data-exfiltration incident across a Windows 11 host and removable media while maintaining strict chain-of-custody verification and benchmarking findings against an independent sealed answer key.",
      architecture:
        "Dual-exhibit acquisition pipeline (50 GB host disk image + 57 GB USB image) verified via SHA-256 hashing, followed by artifact extraction ($MFT, $UsnJrnl, Windows Event Logs/Sysmon, Registry hives, ShellBags, browser state) and custom Python timeline correlation.",
      technologies: [
        "Windows 11 Forensics",
        "NTFS ($MFT / $UsnJrnl)",
        "Sysmon",
        "Registry & ShellBags",
        "Python",
        "python-evtx",
        "regipy",
        "SHA-256",
      ],
      highlights: [
        "Analyzed a 50 GB disk image and 57 GB USB image.",
        "Examined $MFT, $UsnJrnl, registry hives and browser state.",
        "Verified forensic evidence integrity using SHA-256 hashing.",
        "Correlated $UsnJrnl, Sysmon, Registry and ShellBags artifacts.",
        "Developed a verified 27-row activity timeline.",
        "Developed custom Python parsers for $UsnJrnl and event-log windowing.",
        "Benchmarked findings against a sealed 19-step answer key (13 confirmed, 6 revised on evidence).",
      ],
      challengesAndLearnings: [
        "Reconciling timestamp drift and journal rollover across $UsnJrnl and Sysmon event logs required strict time-windowing in custom Python parsers.",
        "Benchmarking against the sealed 19-step answer key reinforced evidence-driven revision: 6 initial hypotheses were revised when artifact correlation showed alternative execution paths.",
      ],
      repoUrl: "https://github.com/PaperHead01/LXL-DFIR-001",
      caseStudyUrl: "/projects/lxl-dfir-001",
      docsUrl: "",
    },
    {
      id: "wazuh-siem-lab",
      title: "Wazuh SIEM — Windows Endpoint Monitoring Lab",
      category: "Security Operations & SIEM",
      dates: "Dec 2026",
      status: "In Progress",
      description:
        "A planned centralized SOC monitoring lab using Wazuh SIEM (Manager, Indexer, Dashboard) on Ubuntu Server LTS and a Windows 10/11 endpoint agent. Phase 1 (26-file repository foundation) is complete; VM deployment and rule validation are in progress.",
      problemStatement:
        "Design a reproducible, defensive lab architecture for centralized Windows Security/System Event Log and Syscheck FIM monitoring, backed by standardized detection engineering, validation test cases, and SOC investigation workflows.",
      architecture:
        "Planned isolated lab pipeline: Windows 10/11 Endpoint → Wazuh Agent (Security/System eventchannel & Syscheck on C:\\Lab-Monitor\\) → Wazuh Manager (Ubuntu Server LTS) → Wazuh Indexer → Wazuh Dashboard → Alert Investigation.",
      hasArchitectureDiagram: true,
      technologies: [
        "Wazuh SIEM",
        "Ubuntu Server LTS",
        "Windows 10/11",
        "Event IDs 4624 / 4625 / 7045",
        "Syscheck (FIM)",
        "Detection Engineering",
      ],
      highlights: [
        "Phase 1 complete: 26-file repository foundation committed on main (docs, infrastructure, configs, detections, test cases, and templates).",
        "Documented 7-stage deployment guide, 5-stage detection engineering pipeline, and 7-step SOC investigation lifecycle.",
        "Defined custom rule ID allocation (100100–100399) and Windows Agent ossec.conf planning templates for Event IDs 4624, 4625, 7045, and Syscheck FIM.",
        "Built validation test-case procedures and a structured SOC incident report template with mandatory log/IP sanitization rules.",
        "Phase 2–4 (Ubuntu/Windows VM deployment, wazuh-logtest validation, and alert evidence) currently in progress.",
      ],
      challengesAndLearnings: [
        "Structuring detection catalogs, rule ID ranges, and test cases before standing up VMs keeps future validation objective and repeatable.",
        "Enforcing strict host-only lab isolation (no public exposure of ports 443, 5601, 1514, 1515, 55000) and pre-commit log sanitization.",
      ],
      repoUrl:
        "https://github.com/PaperHead01/Wazuh-SIEM-Windows-Endpoint-Monitoring-Lab",
      caseStudyUrl: "",
      docsUrl: "",
      hideCaseStudy: true,
    },
    {
      id: "keylogger-poc",
      title: "KeyLogger — Windows Keyboard Event Logging PoC",
      category: "Security Research & Endpoint Monitoring",
      dates: "Educational PoC",
      status: "Completed",
      description:
        "A Python-based Windows keyboard event logging proof of concept packaged as a standalone executable using Nuitka, built to study event handling, timestamped logging, and endpoint detection.",
      problemStatement:
        "Explore how Windows keyboard event handling, timestamped local logging, and Nuitka standalone compilation behave on Windows 10/11 so endpoint monitoring and SOC detection rules can identify suspicious input-capture behavior.",
      architecture:
        "Windows Keyboard Event Source → Python Event Handler (main.py) → Timestamp Generation → Local Log Output (log.txt) for authorized analysis, compiled via Nuitka into a standalone executable (main.exe).",
      technologies: [
        "Python",
        "Nuitka",
        "Windows 10/11",
        "Endpoint Monitoring",
        "Timestamped Logging",
      ],
      highlights: [
        "Python-based Windows keyboard event capture PoC (main.py).",
        "Timestamped local event logging (log.txt) for authorized lab analysis.",
        "Packaged as a standalone Windows executable using Nuitka (main.exe).",
        "Compatible with Windows 10 and Windows 11 controlled test environments.",
        "Demonstrates how endpoint monitoring tools detect suspicious input-capture behavior.",
      ],
      challengesAndLearnings: [
        "Compiling Python event-handling code with Nuitka into standalone Windows binaries illustrates how compiled PoCs appear during endpoint analysis.",
        "Reinforced strict ethical boundaries: isolated authorized testing only, no credential collection, and defensive detection focus.",
      ],
      repoUrl: "https://github.com/PaperHead01/KeyLogger",
      caseStudyUrl: "",
      docsUrl: "",
      hideCaseStudy: true,
    },
  ] satisfies readonly ProjectItem[],
  education: [
    {
      school: "SRM University Delhi-NCR",
      degree: "B.Tech Computer Science — Cybersecurity Specialization",
      start: "2022",
      end: "2026",
      grade: "CGPA: 8.21/10",
    },
    {
      school: "CCE IIT Mandi & Masai School",
      degree: "Certification in Cybersecurity & Ethical Hacking",
      start: "March 2025",
      end: "April 2026",
      grade: "GPA: 8.06/10",
    },
  ] satisfies readonly EducationItem[],
  achievements: [
    {
      title: "1st Place Winner — CarbonXchange",
      issuer: "IIT Delhi TRYST Tech Fest",
      date: "March 2025",
    },
    {
      title: "Infosys Springboard Certified: Cyber Security Overview",
      issuer: "Infosys Springboard",
      date: "2025",
    },
    {
      title: "HackerRank Certified: Python (Basic)",
      issuer: "HackerRank",
      date: "2024",
    },
  ] satisfies readonly AchievementItem[],
  researchTopics: [
    "Digital Forensics and Incident Response",
    "SIEM implementation and log analysis",
    "Windows forensic artifacts",
    "Network traffic analysis",
    "Vulnerability assessment",
    "Practical cybersecurity labs",
  ],
} as const;
