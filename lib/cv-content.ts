// CV-matched positioning content.
//
// This is deliberately code-controlled rather than Sanity-driven: the site's
// primary job is to support 1st Line IT Support applications, so the
// headline, experience, skills and education must match the CV exactly and
// must not drift when CMS content is stale. Sanity still controls projects
// and contact details (see lib/content.ts). If the CV changes, change this
// file in the same commit.
import type {
  Education,
  Experience,
  Service,
  SkillGroup,
} from "./content-types";

export const cvPositioning = {
  headline: "1st Line IT Support Technician in Liverpool",
  tagline:
    "IT Support Technician with hands-on first line, service desk and desktop support experience across Windows environments — troubleshooting hardware, software and user account issues, and helping non-technical users patiently and clearly.",
  aboutParagraphs: [
    "I'm Sufyan Ul Haq, an IT Support Technician based in Liverpool, UK. I currently provide remote customer IT support at Softezm, and before that I was the first point of contact for 10–15 users as an IT Support Technician at NextTech Solutions, looking after Windows and some Linux machines, rebuilds, accounts, printers and day-to-day IT equipment.",
    "My background also includes web development and a BSc in Computer Science, which helps me understand the systems behind the tickets — DNS, hosting, deployments and logs — not just the symptoms users see. I explain fixes clearly to non-technical users and keep clear records of issues, actions taken and resolutions.",
    "I'm looking for a 1st Line IT Support, Service Desk or Technical Consultant role in Liverpool or remote in the UK. I have the right to work in the UK on a Graduate visa valid until August 2027, with no employer sponsorship required, and I hold a full UK driving licence.",
  ],
  seoDescription:
    "Sufyan Ul Haq, 1st Line IT Support Technician in Liverpool, UK. First line and service desk support across Windows, Microsoft 365, user accounts, hardware troubleshooting and remote support with TeamViewer and AnyDesk.",
};

export const cvExperience: Experience[] = [
  {
    role: "Customer IT Support",
    org: "Softezm",
    startDate: "May 2025",
    endDate: "Present",
    bullets: [
      "Provide remote support via TeamViewer and AnyDesk to a small, targeted customer base, diagnosing and resolving software, account and connectivity issues.",
      "Log and track issues in a ticketing system, keeping clear records of actions taken and resolutions.",
      "Assist with software installation, configuration and device setup, guiding non-technical users step by step.",
      "Handle account access issues, including password resets and login problems, and escalate complex cases where appropriate.",
    ],
  },
  {
    role: "Freelance Website Development and Management",
    org: "Self-employed",
    startDate: "May 2025",
    endDate: "Present",
    bullets: [
      "Build, maintain and troubleshoot client websites on WordPress, including updates, plugins, hosting, domains and DNS settings.",
      "Set up and manage client business accounts on Meta platforms, including user access and permissions, and explain fixes clearly to non-technical clients.",
    ],
  },
  {
    role: "IT Support Technician",
    org: "NextTech Solutions",
    location: "Rawalpindi, Pakistan",
    startDate: "April 2022",
    endDate: "March 2024",
    bullets: [
      "First point of contact for 10–15 users, diagnosing and resolving hardware, software and connectivity issues on Windows and some Linux machines.",
      "Carried out full Windows rebuilds and clean installs on desktops and laptops, including driver, update and software configuration.",
      "Installed and configured antivirus and business software as part of standard machine builds.",
      "Performed hardware checks and repairs on computers, laptops and peripherals to minimise downtime.",
      "Managed user account and password administration, including resets, access issues and account setup.",
      "Supported printers and other day-to-day IT equipment across the business.",
    ],
  },
  {
    role: "Web Developer",
    org: "NextTech Solutions",
    location: "Rawalpindi, Pakistan",
    startDate: "March 2021",
    endDate: "March 2022",
    bullets: [
      "Developed and maintained business websites using HTML, CSS, JavaScript and PHP, with databases and backend functionality.",
      "Diagnosed and fixed website and application issues through root-cause investigation.",
    ],
  },
];

export const cvSkillGroups: SkillGroup[] = [
  {
    title: "IT Support",
    description: "First line and service desk support, day to day.",
    skills: [
      "First Line Support",
      "Service Desk",
      "Incident & Service Request Handling",
      "Ticketing System",
      "Remote Support (TeamViewer, AnyDesk)",
      "Escalation",
      "User Onboarding",
      "Customer Service",
    ],
    isCurrentlyLearning: false,
  },
  {
    title: "Systems & Microsoft",
    description: "Operating systems and account administration.",
    skills: [
      "Windows",
      "Linux",
      "macOS",
      "Microsoft 365",
      "User Account & Password Administration",
      "Active Directory (basic)",
      "Google Workspace",
    ],
    isCurrentlyLearning: false,
  },
  {
    title: "Hardware & Software",
    description: "Devices, builds and peripherals.",
    skills: [
      "Desktop & Laptop Diagnosis and Repair",
      "Windows Rebuilds & Clean Installs",
      "Driver & Update Installation",
      "Antivirus & Security Software",
      "Printer Setup & Support",
      "Peripherals",
    ],
    isCurrentlyLearning: false,
  },
  {
    title: "Networking & Web",
    description: "Connectivity basics and the web stack behind them.",
    skills: [
      "TCP/IP",
      "DNS",
      "DHCP",
      "Connectivity Troubleshooting",
      "WordPress",
      "Hosting & Domains",
      "AWS (S3, IAM)",
      "Vercel",
      "Git & GitHub",
    ],
    isCurrentlyLearning: false,
  },
];

export const cvEducation: Education[] = [
  {
    degree: "MSc Digital Marketing",
    org: "University of Chester, UK",
    year: "2024 – 2025",
  },
  {
    degree: "BSc Computer Science",
    org: "Federal Urdu University of Arts, Science and Technology (FUUAST), Islamabad, Pakistan",
    year: "2019 – 2023",
  },
];

// Freelance is secondary to the IT job search: two honest offers only,
// matching the freelance work on the CV.
export const cvServices: Service[] = [
  {
    slug: "wordpress-website-development",
    title: "WordPress Websites",
    summary:
      "Build, maintain and troubleshoot WordPress websites for small businesses, including updates, plugins, hosting, domains and DNS.",
    whoFor:
      "Small businesses that need a reliable website and someone who explains things clearly when something breaks.",
    includes: [
      "WordPress build, updates and plugin management",
      "Hosting, domain and DNS setup",
      "Troubleshooting website and account issues",
    ],
    deliverables: ["A live, maintained website you can update"],
    technologies: ["WordPress", "DNS", "Hosting"],
  },
  {
    slug: "website-support-and-setup",
    title: "Website Support & Account Setup",
    summary:
      "Help with business accounts, user access and permissions, and the technical setup around a small business website.",
    whoFor:
      "Small businesses setting up or tidying their online accounts and website infrastructure.",
    includes: [
      "Meta business account setup (Facebook and Instagram)",
      "User access and permissions",
      "Deployment, domain and HTTPS setup",
    ],
    deliverables: ["Accounts and website set up correctly, with access documented"],
    technologies: ["Meta Business Suite", "Vercel", "AWS (S3, IAM)"],
  },
];
