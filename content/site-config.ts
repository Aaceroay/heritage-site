import type { Affiliation, ProfileLink } from "@/lib/types";

/**
 * SITE-WIDE CONFIGURATION
 * -----------------------
 * Edit the values below to update the candidate's identity across the
 * entire site: metadata, JSON-LD structured data, header/footer links,
 * and the contact page. Nothing else in the codebase should need to
 * change when these values change.
 *
 * All fields marked "PLACEHOLDER" must be replaced with real information
 * before the site goes live. Do not invent institutions, dates, or
 * credentials — leave a placeholder rather than guessing.
 */

export const siteConfig = {
  siteUrl: "https://cas.uoregon.edu/directory/profiles/all/aaceroay",

  name: {
    en: "Alejandro Acero Ayuda",
    es: "Alejandro Acero Ayuda",
  },

  title: {
    en: "PhD Candidate in Romance Languages",
    es: "Doctorado en Lenguas Romances",
  },

  specialization: {
    en: "Hispanic Sociolinguistics, Heritage Language Pedagogy, and AI/ Digital Humanities",
    es: "Sociolingüística del español, pedagogía de lenguas de herencia e inteligencia artificial (IA) / humanidades digitales",
  },

  institution: {
    en: "Schnitzer School of Global Studies and Languages, University of Oregon",
    es: "Schnitzer School of Global Studies and Languages, Universidad de Oregón",
  },

  region: {
    en: "Eugene, Oregon (United States)",
    es: "Eugene, Oregon, (Estados Unidos)",
  },

  email: "aaceroay@uoregon.edu",

  orcid: "https://orcid.org/0000-0002-1193-3629",

  jobMarketStatus: {
    en: "On the 2026–2027 academic job market",
    es: "En el mercado laboral académico 2026–2027",
  },

  defaultLocale: "en" as const,
  locales: ["en", "es"] as const,
};

export const profileLinks: ProfileLink[] = [
  { label: "ORCID", href: siteConfig.orcid, enabled: true },
  { label: "GitHub", href: "https://github.com/Aaceroay/", enabled: true },
  { label: "Email", href: `mailto:${siteConfig.email}`, enabled: true },
  { label: "Institutional profile", href: "https://cas.uoregon.edu/directory/profiles/all/aaceroay", enabled: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/alejandroaceroayuda/", enabled: true },
  { label: "Academia.edu", href: "https://unizar.academia.edu/AlejandroAceroAyuda", enabled: true },
];

export const affiliations: Affiliation[] = [
  {
    name: "Project e-Telling (Co-Founder & Executive Director)",
    type: "community-organization",
    url: "https://humanities.ufl.edu/award-recipients/public-humanities-programs/",
  },
  {
    name: "Sociolinguistics Oregon Lab - SOL, University of Oregon",
    type: "research-group",
  },
  {
    name: "Advising & Student Success - UO Hispanic-Serving Research Institution (HSRI)",
    type: "research-group",
    url: "https://blogs.uoregon.edu/uohsi/",
  },
  {
    name: "American Council on the Teaching of Foreign Languages (ACTFL)",
    type: "professional-association",
    url: "https://actfl.org",
  },
  {
    name: "Hungarian Association of Spanish Teachers (AHPE)",
    type: "professional-association",
  },
  {
    name: "Modern Language Association (MLA) – LLC Sephardic Discussion Group Executive Committee",
    type: "professional-association",
    url: "https://mla.org",
  },
  {
    name: "Ladinokomunita (Judeo-Spanish Community)",
    type: "community-organization",
  },
];
