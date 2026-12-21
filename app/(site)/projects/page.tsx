import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { getProjects, getCompletedProjects, getInProgressProjects } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technical Projects",
  description:
    "Technical projects by Sufyan Ul Haq, a 1st Line IT Support Technician in Liverpool: deployment, DNS and HTTPS, APIs, databases and troubleshooting real systems.",
  path: "/projects",
});

export default async function ProjectsPage() {
  const projects = await getProjects();
  const completed = getCompletedProjects(projects);
  const inProgress = getInProgressProjects(projects);

  return (
    <>
      <Section className="pt-16 sm:pt-20" reveal>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Technical Projects
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-foreground/70">
          Technical proof alongside my IT support experience: projects
          covering deployment, DNS and HTTPS, hosting, APIs, databases and
          diagnosing why real systems break.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {completed.map((project) => (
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
    </>
  );
}
