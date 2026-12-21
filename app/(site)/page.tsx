import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { GitHubActivity } from "@/components/GitHubActivity";
import { HeroReveal } from "@/components/motion/Hero";
import {
  getSiteSettings,
  getProjects,
  getCompletedProjects,
  getInProgressProjects,
} from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { whatsappUrl } from "@/lib/site";
import { Headphones, Monitor, Network } from "lucide-react";

export async function generateMetadata() {
  const settings = await getSiteSettings();
  return pageMetadata({
    title: "1st Line IT Support Technician in Liverpool",
    description: settings.seoDescription,
    path: "/",
  });
}

const capabilities = [
  {
    icon: Headphones,
    title: "First Line & Service Desk Support",
    description:
      "First point of contact for users: logging and tracking issues in a ticketing system, resolving what I can, escalating clearly when I can't, and keeping records of every fix.",
  },
  {
    icon: Monitor,
    title: "Windows, Accounts & Devices",
    description:
      "Windows rebuilds and clean installs, drivers and updates, Microsoft 365 and user account administration, hardware and peripheral diagnosis, and printer support.",
  },
  {
    icon: Network,
    title: "Remote Support & Connectivity",
    description:
      "Remote support via TeamViewer and AnyDesk, plus TCP/IP, DNS and DHCP connectivity troubleshooting — backed by web development experience, so I understand the systems behind the tickets.",
  },
];

const process = [
  {
    step: "01",
    title: "Listen & Log",
    description:
      "Understand the issue and its impact on the user, then log it clearly in the ticketing system.",
  },
  {
    step: "02",
    title: "Diagnose",
    description:
      "Work through hardware, software, account and connectivity causes methodically instead of guessing.",
  },
  {
    step: "03",
    title: "Resolve or Escalate",
    description:
      "Fix it at first line where possible; escalate with clear notes and what has already been tried where not.",
  },
  {
    step: "04",
    title: "Record & Follow Up",
    description:
      "Document the resolution so the next person — or the same user next month — isn't starting from zero.",
  },
];

const openTo = [
  "1st Line IT Support",
  "Service Desk Analyst",
  "Technical Consultant",
  "Desktop Support",
  "Liverpool & Remote (UK)",
];

// Strongest, most relevant projects first as technical proof. Weaker or
// older projects stay on /projects but don't lead the homepage.
const FEATURED_PROJECT_SLUGS = [
  "sufyanulhaq-com",
  "ai-docs-assistant",
  "pulse",
];

export default async function Home() {
  const [settings, projects] = await Promise.all([
    getSiteSettings(),
    getProjects(),
  ]);

  const completed = getCompletedProjects(projects);
  const featured = FEATURED_PROJECT_SLUGS.map((slug) =>
    completed.find((project) => project.slug === slug),
  ).filter((project) => project !== undefined);
  const homepageProjects = (featured.length > 0 ? featured : completed).slice(0, 3);
  const inProgress = getInProgressProjects(projects);

  return (
    <>
      <Section className="pt-20 sm:pt-28">
        <HeroReveal>
          <div>
            <p className="mb-4 text-sm font-medium text-foreground/60">
              {settings.location}
            </p>
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
              {settings.headline}
            </h1>
            <p className="mt-6 max-w-xl text-lg text-foreground/70">
              {settings.tagline}
            </p>
            <p className="mt-4 max-w-xl text-sm text-foreground/60">
              Right to work in the UK on a Graduate visa valid until August
              2027 — no employer sponsorship required. Full UK driving
              licence.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/about">Experience &amp; Skills</Button>
              <Button href="/contact" variant="secondary">
                Contact Me
              </Button>
            </div>
          </div>
        </HeroReveal>
      </Section>

      <Section className="border-t border-border" reveal>
        <h2 className="text-2xl font-semibold tracking-tight">What I Do</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-3">
          {capabilities.map((capability) => (
            <div key={capability.title} className="card-surface rounded-2xl p-6">
              <capability.icon
                className="h-6 w-6 text-accent"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <h3 className="mt-4 font-medium">{capability.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">
                {capability.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border" reveal>
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight">
              Technical Proof
            </h2>
            <p className="mt-2 max-w-xl text-sm text-foreground/70">
              Projects that show how I work with real systems: deployment,
              DNS and HTTPS, logs, APIs and databases.
            </p>
          </div>
          <Button href="/projects" variant="secondary">
            All Projects
          </Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homepageProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      {inProgress.length > 0 && (
        <Section className="border-t border-border" reveal>
          <h2 className="text-2xl font-semibold tracking-tight">
            Currently Building
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {inProgress.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Section>
      )}

      <Section className="border-t border-border" reveal>
        <h2 className="text-2xl font-semibold tracking-tight">How I Work</h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item) => (
            <div key={item.step}>
              <span className="font-mono text-sm text-accent">{item.step}</span>
              <h3 className="mt-2 font-medium">{item.title}</h3>
              <p className="mt-2 text-sm text-foreground/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border" reveal>
        <h2 className="text-2xl font-semibold tracking-tight">
          Code on GitHub
        </h2>
        <p className="mt-3 max-w-xl text-foreground/70">
          A few current repositories, pulled live from GitHub.
        </p>
        <div className="mt-8">
          <GitHubActivity />
        </div>
        <div className="mt-6">
          <Button
            href={settings.githubUrl}
            variant="secondary"
            external
            trackEvent="GitHub Profile Click (Home)"
          >
            View GitHub Profile
          </Button>
        </div>
      </Section>

      <Section className="border-t border-border" reveal>
        <h2 className="text-2xl font-semibold tracking-tight">Open To</h2>
        <div className="mt-6 flex flex-wrap gap-2">
          {openTo.map((item) => (
            <span
              key={item}
              className="rounded-full border border-accent/30 bg-accent/5 px-3.5 py-1.5 text-sm text-foreground/80"
            >
              {item}
            </span>
          ))}
        </div>
        <p className="mt-6 max-w-xl text-sm text-foreground/60">
          I also take on a small amount of freelance WordPress website work
          alongside my IT support role.{" "}
          <a href="/services" className="font-medium text-foreground hover:underline">
            See freelance services
          </a>
          .
        </p>
      </Section>

      <Section className="border-t border-border" reveal>
        <div className="card-surface rounded-2xl p-8 sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight">
            Hiring for a 1st Line IT role?
          </h2>
          <p className="mt-3 max-w-xl text-foreground/70">
            I&apos;d like to hear from you. I&apos;m based in Liverpool, open
            to remote roles across the UK, and available to discuss how my
            support experience fits your team.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <Button href="/contact" trackEvent="Contact (Home)">
              Get in Touch
            </Button>
            {settings.whatsapp && (
              <Button
                href={whatsappUrl(settings.whatsapp)}
                variant="secondary"
                external
                trackEvent="WhatsApp Click (Home)"
              >
                Message on WhatsApp
              </Button>
            )}
            <Button href="/about" variant="secondary">
              Experience &amp; Skills
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
