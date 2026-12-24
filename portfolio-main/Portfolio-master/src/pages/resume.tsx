import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import Layout, { screenOnly, shell } from '@/components/Layout';
import Seo from '@/components/Seo';
import {
  alsoFamiliar,
  education,
  jobs,
  person,
  projects,
  skills,
} from '@/content/profile';
import { SITE_URL, generateBreadcrumbJsonLd } from '@/lib/seo';

const row = {
  display: 'flex',
  flexWrap: 'wrap',
  justifyContent: 'space-between',
  columnGap: 2,
} as const;

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Box
      component='section'
      sx={{ marginTop: 3.5, '@media print': { marginTop: '12pt' } }}
    >
      <Typography
        variant='h2'
        sx={{
          fontSize: '1.25rem',
          color: 'primary.main',
          borderBottom: 2,
          borderColor: 'divider',
          paddingBottom: 0.5,
          marginBottom: 1.5,
          '@media print': { fontSize: '12pt', marginBottom: '5pt' },
        }}
      >
        {title}
      </Typography>
      {children}
    </Box>
  );
}

/** Also the source of the PDF: see "Updating the CV" in the README. */
export default function Resume() {
  return (
    <Layout>
      <Seo
        title='CV of Pasandu Vihansith | Full-stack developer'
        description='CV of Pasandu Vihansith, full-stack developer in Sri Lanka: work experience, projects, skills and education. Read it here or download the PDF.'
        path='/resume/'
        jsonLd={[
          generateBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'CV', path: '/resume/' },
          ]),
        ]}
      />
      <Box
        sx={{
          ...shell,
          maxWidth: 860,
          paddingInline: { xs: '20px', md: 0 },
          paddingBlock: 3,
          ...screenOnly,
        }}
      >
        <Button
          variant='contained'
          href={person.cv}
          download='Pasandu_Vihansith_CV.pdf'
        >
          Download CV (PDF)
        </Button>
      </Box>
      <Box
        sx={{
          ...shell,
          maxWidth: 860,
          bgcolor: 'background.paper',
          paddingInline: { xs: '20px', sm: '56px' },
          paddingBlock: { xs: '32px', sm: '56px' },
          marginBottom: 'clamp(40px, 6vw, 80px)',
          '@media print': {
            padding: 0,
            // Kerning makes PDF readers drop spaces, which breaks CV scanners.
            fontKerning: 'none',
            letterSpacing: 0,
            margin: 0,
            maxWidth: 'none',
            '& p, & li': { fontSize: '9.5pt', lineHeight: 1.4 },
            '& a': { fontSize: '9.5pt' },
            '& article': { breakInside: 'avoid' },
          },
        }}
      >
        <Typography
          variant='h1'
          sx={{
            fontSize: 'clamp(2rem, 1.6rem + 1.6vw, 2.75rem)',
            '@media print': { fontSize: '22pt' },
          }}
        >
          {person.name}
        </Typography>
        <Typography sx={{ fontWeight: 600, marginTop: 1 }}>
          {person.role}, {person.country}
        </Typography>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: 2.5,
            marginTop: 1,
            '& a': {
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: 44,
              '@media print': { minHeight: 0 },
            },
          }}
        >
          <Link href={`mailto:${person.email}`}>{person.email}</Link>
          <Link href={`tel:${person.phone.replace(/\s/g, '')}`}>
            {person.phone}
          </Link>
          <Link href={person.linkedin}>LinkedIn</Link>
          <Link href={person.github}>GitHub</Link>
          <Link href={`${SITE_URL}/`}>Portfolio</Link>
        </Box>
        <Typography sx={{ marginTop: 1.5 }}>{person.summary}</Typography>

        <Block title='Experience'>
          {jobs.map(job => (
            <Box
              component='article'
              key={job.employer}
              sx={{ marginBottom: 2 }}
            >
              <Box sx={row}>
                <Typography sx={{ fontWeight: 700 }}>
                  {job.title}, {job.employer}
                </Typography>
                <Typography color='text.secondary'>{job.period}</Typography>
              </Box>
              <Box
                component='ul'
                sx={{ paddingLeft: '1.2em', marginBlock: 0.5 }}
              >
                {job.points.map(point => (
                  <Typography component='li' key={point}>
                    {point}
                  </Typography>
                ))}
              </Box>
            </Box>
          ))}
        </Block>

        <Block title='Projects'>
          {projects.slice(0, 3).map(project => (
            <Box
              component='article'
              key={project.slug}
              sx={{ marginBottom: 1.5 }}
            >
              <Typography sx={{ fontWeight: 700 }}>
                {project.page ? (
                  <Link href={`${SITE_URL}${project.page}`}>
                    {project.title}
                  </Link>
                ) : (
                  project.title
                )}{' '}
                ({project.stack.join(', ')})
              </Typography>
              <Typography>
                {project.summary} {project.role}
              </Typography>
            </Box>
          ))}
        </Block>

        <Block title='Skills'>
          <Typography>
            {[...skills.map(item => item.skill), ...alsoFamiliar].join(', ')}
          </Typography>
        </Block>

        <Block title='Education'>
          {education.map(item => (
            <Box key={item.award} sx={{ ...row, marginBottom: 0.5 }}>
              <Typography>
                <strong>{item.award}</strong>, {item.place}
              </Typography>
              <Typography color='text.secondary'>{item.period}</Typography>
            </Box>
          ))}
        </Block>
        <Typography sx={{ marginTop: 2.5 }}>
          References available on request.
        </Typography>
      </Box>
    </Layout>
  );
}
