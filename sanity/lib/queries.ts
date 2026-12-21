import { defineQuery } from "next-sanity";

export const siteSettingsQuery = defineQuery(`
  *[_type == "siteSettings"][0]{
    headline,
    tagline,
    aboutText,
    email,
    location,
    githubUrl,
    linkedinUrl,
    whatsapp,
    seoDescription
  }
`);

export const projectsQuery = defineQuery(`
  *[_type == "project"] | order(orderRank asc){
    "slug": slug.current,
    name,
    status,
    tag,
    summary,
    problem,
    solution,
    architecture,
    techStack,
    keyFeatures,
    whatILearned,
    githubUrl,
    demoUrl,
    "screenshotUrl": screenshot.asset->url,
    "updatedAt": _updatedAt
  }
`);

export const projectBySlugQuery = defineQuery(`
  *[_type == "project" && slug.current == $slug][0]{
    "slug": slug.current,
    name,
    status,
    tag,
    summary,
    problem,
    solution,
    architecture,
    techStack,
    keyFeatures,
    whatILearned,
    githubUrl,
    demoUrl,
    "screenshotUrl": screenshot.asset->url,
    "updatedAt": _updatedAt
  }
`);

export const skillGroupsQuery = defineQuery(`
  *[_type == "skillGroup"] | order(orderRank asc){
    title,
    description,
    skills,
    isCurrentlyLearning
  }
`);

export const servicesQuery = defineQuery(`
  *[_type == "service"] | order(orderRank asc){
    "slug": slug.current,
    title,
    summary,
    whoFor,
    includes,
    deliverables,
    technologies
  }
`);

export const experienceQuery = defineQuery(`
  *[_type == "experience"] | order(orderRank asc){
    role,
    org,
    location,
    startDate,
    endDate,
    bullets
  }
`);

export const educationQuery = defineQuery(`
  *[_type == "education"] | order(orderRank asc){
    degree,
    org,
    year
  }
`);
