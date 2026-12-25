import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { type Project, projects } from '@/content/profile';
import {
  type Route,
  generateBreadcrumbJsonLd,
  generateProjectJsonLd,
} from '@/lib/seo';
import Contact from './Contact';
import Layout, { shell } from './Layout';
import MoreLink from './MoreLink';
import { PageIntro } from './Section';
import Seo from './Seo';

interface CaseStudyProps {
  slug: Project['slug'];
  path: Route;
  title: string;
  description: string;
  languages: string[];
  children: ReactNode;
}

export default function CaseStudy({
  slug,
  path,
  title,
  description,
  languages,
  children,
}: CaseStudyProps) {
  const project = projects.find(item => item.slug === slug);
  if (!project) throw new Error(`No project called ${slug}`);
  return (
    <Layout>
      <Seo
        title={title}
        description={description}
        path={path}
        jsonLd={[
          generateProjectJsonLd({
            title: project.title,
            summary: project.summary,
            path,
            codeUrl: project.links[project.links.length - 1]?.href ?? '',
            languages,
          }),
          generateBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/project/' },
            { name: project.title, path },
          ]),
        ]}
      />
      <PageIntro title={project.title}>
        {project.summary} {project.role}
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: 3,
            marginTop: 1.5,
            fontSize: '1.0625rem',
            '& a': {
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: 44,
            },
          }}
        >
          {project.links.map(link => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </Box>
      </PageIntro>
      <Box sx={{ bgcolor: 'background.paper' }}>
        <Box
          sx={{
            ...shell,
            paddingBlock: 'clamp(48px, 7vw, 88px)',
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr)',
            rowGap: 'clamp(48px, 6vw, 80px)',
          }}
        >
          {children}
          <MoreLink href='/project/'>Back to all projects</MoreLink>
        </Box>
      </Box>
      <Contact />
    </Layout>
  );
}

export function Chapter({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Box component='section'>
      <Typography variant='h2' sx={{ marginBottom: 2.5 }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

export function Prose({ children }: { children: ReactNode }) {
  return <Typography sx={{ maxWidth: '62ch' }}>{children}</Typography>;
}
