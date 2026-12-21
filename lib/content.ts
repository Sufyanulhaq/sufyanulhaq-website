import { client } from "@/sanity/lib/client";
import { isSanityConfigured } from "@/sanity/env";
import { projectsQuery, projectBySlugQuery } from "@/sanity/lib/queries";
import { seedSiteSettings, seedProjects } from "@/sanity/seed-data";
import {
  cvPositioning,
  cvExperience,
  cvSkillGroups,
  cvEducation,
  cvServices,
} from "./cv-content";
import type {
  SiteSettings,
  Project,
  SkillGroup,
  Service,
  Experience,
  Education,
} from "./content-types";

const REVALIDATE_SECONDS = 60;

async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
): Promise<T | null> {
  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
  } catch (error) {
    // A failed content read must never take a page down. Returning null lets
    // every caller fall through to its seed-data fallback, so the site keeps
    // serving 200s (with slightly stale content) instead of 5xx to crawlers.
    console.error("Sanity fetch failed, falling back to seed data:", error);
    return null;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  // Positioning (headline, tagline, about text, SEO description) is
  // code-controlled in lib/cv-content.ts so the site always matches the
  // 1st Line IT Support CV, even if Sanity content is stale. Sanity still
  // controls contact details and links.
  const positioning = {
    headline: cvPositioning.headline,
    tagline: cvPositioning.tagline,
    aboutParagraphs: cvPositioning.aboutParagraphs,
    seoDescription: cvPositioning.seoDescription,
  };

  if (!isSanityConfigured) return { ...seedSiteSettings, ...positioning };

  const result = await sanityFetch<{
    email?: string;
    location?: string;
    githubUrl?: string;
    linkedinUrl?: string;
    whatsapp?: string;
  } | null>(
    `*[_type == "siteSettings"][0]{ email, location, githubUrl, linkedinUrl, whatsapp }`,
  );

  if (!result) return { ...seedSiteSettings, ...positioning };

  return {
    ...positioning,
    email: result.email || seedSiteSettings.email,
    location: result.location || seedSiteSettings.location,
    githubUrl: result.githubUrl || seedSiteSettings.githubUrl,
    linkedinUrl: result.linkedinUrl || seedSiteSettings.linkedinUrl,
    whatsapp: result.whatsapp || seedSiteSettings.whatsapp,
  };
}

export async function getProjects(): Promise<Project[]> {
  if (!isSanityConfigured) return seedProjects;
  const result = await sanityFetch<Project[]>(projectsQuery);
  return result?.length ? result : seedProjects;
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const seedMatch = seedProjects.find((p) => p.slug === slug);
  if (!isSanityConfigured) return seedMatch;

  const result = await sanityFetch<Project | null>(projectBySlugQuery, { slug });
  // `result` is null both when the slug genuinely doesn't exist and when the
  // fetch failed. Fall back to a seed match so a Sanity outage doesn't turn a
  // known project URL into a 404; a truly unknown slug still resolves to
  // undefined and the page renders notFound().
  return result ?? seedMatch;
}

export function getCompletedProjects(projects: Project[]) {
  return projects.filter((p) => p.status === "completed");
}

export function getInProgressProjects(projects: Project[]) {
  return projects.filter((p) => p.status !== "completed");
}

// Experience, skills, education and freelance services match the CV and are
// code-controlled (lib/cv-content.ts) for the same reason as positioning:
// employers comparing the site with the CV must see the same story, dates
// included, regardless of CMS state.
export async function getSkillGroups(): Promise<SkillGroup[]> {
  return cvSkillGroups;
}

export async function getServices(): Promise<Service[]> {
  return cvServices;
}

export async function getExperience(): Promise<Experience[]> {
  return cvExperience;
}

export async function getEducation(): Promise<Education[]> {
  return cvEducation;
}
