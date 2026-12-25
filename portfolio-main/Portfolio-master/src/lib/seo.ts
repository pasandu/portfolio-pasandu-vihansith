/** Page metadata and structured data, cut down from the template's SEO layer. */
import { education, jobs, person, skills } from '@/content/profile';

export const SITE_URL =
  process.env['NEXT_PUBLIC_APP_URL'] ||
  'https://portfolio-pasandu-vihansith.vercel.app';

export const OG_IMAGE = {
  url: `${SITE_URL}/og-image.jpg`,
  width: 1200,
  height: 630,
  alt: `${person.name}, ${person.role.toLowerCase()} in ${person.country}`,
};

/** Every indexable route. The sitemap test checks this against the pages. */
export const ROUTES = [
  '/',
  '/about/',
  '/project/',
  '/project/bee-health/',
  '/project/meal-planner/',
  '/resume/',
] as const;

export type Route = (typeof ROUTES)[number];

const PERSON_ID = `${SITE_URL}/#person`;

export function generatePersonJsonLd() {
  const degree = education[0];
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: person.name,
    givenName: person.givenName,
    familyName: person.familyName,
    jobTitle: person.role,
    description: person.summary,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/portrait-960.webp`,
    email: `mailto:${person.email}`,
    address: { '@type': 'PostalAddress', addressCountry: 'LK' },
    sameAs: [person.github, person.linkedin],
    knowsAbout: skills.map(item => item.skill),
    ...(degree && {
      alumniOf: { '@type': 'CollegeOrUniversity', name: degree.place },
      hasCredential: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: degree.award,
      },
    }),
    hasOccupation: jobs.map(job => ({
      '@type': 'Role',
      roleName: job.title,
      startDate: job.start,
      endDate: job.end,
      hasOccupation: { '@type': 'Occupation', name: job.title },
    })),
  };
}

export function generateProfilePageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/`,
    mainEntity: generatePersonJsonLd(),
  };
}

export function generateProjectJsonLd(project: {
  title: string;
  summary: string;
  path: Route;
  codeUrl: string;
  languages: string[];
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name: project.title,
    description: project.summary,
    url: `${SITE_URL}${project.path}`,
    codeRepository: project.codeUrl,
    programmingLanguage: project.languages,
    contributor: { '@type': 'Person', '@id': PERSON_ID, name: person.name },
  };
}

export function generateBreadcrumbJsonLd(
  items: { name: string; path: Route }[]
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
