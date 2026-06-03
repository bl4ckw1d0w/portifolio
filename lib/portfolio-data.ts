import {
  ArrowDownToLine,
  Bot,
  Braces,
  BriefcaseBusiness,
  Bug,
  Cloud,
  Globe2,
  Mail,
  MessageCircle,
  Network,
  Radar,
  ShieldCheck,
  Terminal,
  Code2,
  Users
} from "lucide-react";

export const profile = {
  name: "Luana Cordeiro",
  location: "Brazil | Open to Spain and European Union relocation",
  email: "work.luanacordeiro@gmail.com",
  linkedin: "https://www.linkedin.com/in/black-widow/",
  github: "https://github.com/bl4ckw1d0w",
  whatsapp: "https://wa.me/5500000000000",
  cv: "/luana-cordeiro-cv.txt",
  roles: [
    "Network Operations Center (NOC) Analyst",
    "Cybersecurity Professional",
    "Golang Developer",
    "AWS Cloud Enthusiast"
  ]
};

export const actions = [
  { label: "Download CV", href: profile.cv, icon: ArrowDownToLine, download: true },
  { label: "LinkedIn", href: profile.linkedin, icon: Users },
  { label: "GitHub", href: profile.github, icon: Code2 },
  { label: "Contact Me", href: "#contact", icon: Mail }
];

export const experience = [
  {
    company: "L2K Telecom",
    role: "NOC Analyst",
    icon: Radar,
    items: [
      "Network monitoring",
      "Fiber optic troubleshooting",
      "IPv6 support",
      "Router and ONU management",
      "Incident response",
      "Process automation"
    ]
  },
  {
    company: "IntruderLabs",
    role: "Junior Software Developer",
    icon: Braces,
    items: [
      "Golang development",
      "AWS integrations",
      "Internal security tools",
      "Code auditing",
      "Technical troubleshooting"
    ]
  },
  {
    company: "Cyber Security Analyst",
    role: "Security Operations and Assessment",
    icon: ShieldCheck,
    items: [
      "Vulnerability assessment",
      "Security reports",
      "Threat analysis",
      "Nessus",
      "Nmap",
      "Burp Suite",
      "DefectDojo"
    ]
  }
];

export const skills = [
  { label: "Networking", value: 90, icon: Network },
  { label: "Cybersecurity", value: 85, icon: ShieldCheck },
  { label: "Golang", value: 75, icon: Braces },
  { label: "AWS", value: 70, icon: Cloud },
  { label: "Linux", value: 75, icon: Terminal },
  { label: "Automation", value: 85, icon: Bot }
];

export const certifications = [
  "AWS",
  "API Gateway",
  "Service Mesh with Istio",
  "Kubernetes",
  "Cybersecurity Training"
];

export const projects = [
  {
    title: "NOC Knowledge Base System",
    image: "/images/project-noc-kb.webp",
    description:
      "Structured operational knowledge base for network incidents, escalation flows and recurring troubleshooting procedures.",
    technologies: ["Golang", "Networking", "Markdown", "Automation"],
    github: `${profile.github}/noc-knowledge-base-system`
  },
  {
    title: "Network Diagnostic Toolkit",
    image: "/images/project-diagnostic-toolkit.webp",
    description:
      "Toolkit concept for route checks, IPv6 validation, latency triage and router/ONU diagnostic workflows.",
    technologies: ["Linux", "Nmap", "IPv6", "Shell"],
    github: `${profile.github}/network-diagnostic-toolkit`
  },
  {
    title: "Automated Backup Platform",
    image: "/images/project-backup-platform.webp",
    description:
      "Automated backup and health monitoring platform focused on reliable cloud operations and process visibility.",
    technologies: ["AWS", "Golang", "Automation", "Cloud"],
    github: `${profile.github}/automated-backup-platform`
  },
  {
    title: "Cybersecurity Assessment Dashboard",
    image: "/images/project-security-dashboard.webp",
    description:
      "Security dashboard for vulnerability tracking, report organization and remediation prioritization.",
    technologies: ["Nessus", "Burp Suite", "DefectDojo", "Nmap"],
    github: `${profile.github}/cybersecurity-assessment-dashboard`
  }
];

export const languages = [
  ["Portuguese", "Native"],
  ["English", "Intermediate"],
  ["Spanish", "Learning"],
  ["LIBRAS", "Fluent"]
];

export const timeline = [
  { title: "Technology Experience", text: "Built a professional foundation across operations, development and security.", icon: BriefcaseBusiness },
  { title: "Networking Focus", text: "Hands-on NOC background with monitoring, fiber support, IPv6 and device management.", icon: Network },
  { title: "Security Practice", text: "Experience with vulnerability assessment, threat analysis and reporting workflows.", icon: Bug },
  { title: "European Market Interest", text: "Focused on Spain and EU opportunities where infrastructure and security skills create impact.", icon: Globe2 },
  { title: "Relocation Ready", text: "Available for international hiring paths, interviews and relocation planning.", icon: MessageCircle }
];

export const contacts = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "LinkedIn", value: "linkedin.com/in/black-widow/", href: profile.linkedin, icon: Users },
  { label: "GitHub", value: "github.com/bl4ckw1d0w", href: profile.github, icon: Code2 },
  { label: "WhatsApp", value: "Direct message", href: profile.whatsapp, icon: MessageCircle }
];
