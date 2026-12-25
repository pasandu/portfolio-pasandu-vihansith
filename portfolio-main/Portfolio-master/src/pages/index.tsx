import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import Contact from '@/components/Contact';
import JobEntry from '@/components/JobEntry';
import Layout, { shell } from '@/components/Layout';
import MoreLink from '@/components/MoreLink';
import Picture from '@/components/Picture';
import ProjectEntry from '@/components/ProjectEntry';
import Section from '@/components/Section';
import Seo from '@/components/Seo';
import { jobs, lookingFor, person, projects } from '@/content/profile';
import { generateProfilePageJsonLd } from '@/lib/seo';

export default function Home() {
  return (
    <Layout>
      <Seo
        title='Pasandu Vihansith | Full-stack developer in Sri Lanka'
        description='Full-stack developer in Sri Lanka working with React, Node.js and Spring Boot. SLIIT graduate, former Bank of Ceylon intern. Open to associate engineer roles.'
        path='/'
        jsonLd={[generateProfilePageJsonLd()]}
      />
      <Box
        sx={{
          position: 'relative',
          overflow: 'hidden',
          marginTop: { md: '-72px' },
          minHeight: { md: 'min(780px, 100svh)' },
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { md: 'center' },
        }}
      >
        <Box
          sx={{
            ...shell,
            position: 'relative',
            zIndex: 1,
            paddingTop: { xs: '28px', md: '96px' },
            paddingBottom: { xs: 0, md: '64px' },
          }}
        >
          <Box sx={{ maxWidth: { md: 610 } }}>
            <Typography variant='h1'>{person.name}</Typography>
            <Typography
              sx={{
                fontSize: 'clamp(1.25rem, 1.1rem + 0.8vw, 1.625rem)',
                lineHeight: 1.4,
                marginBlock: 3,
                maxWidth: '30ch',
              }}
            >
              I build full-stack web applications, and I’ve spent a year keeping
              production servers running.
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <Button variant='contained' href={`mailto:${person.email}`}>
                Email Pasandu
              </Button>
              <Button
                variant='outlined'
                color='inherit'
                component={NextLink}
                href='/resume/'
              >
                View CV
              </Button>
            </Box>
            <Typography
              sx={{ marginTop: 3, fontWeight: 600, maxWidth: '44ch' }}
            >
              {lookingFor}
            </Typography>
          </Box>
        </Box>
        <Picture
          name='portrait'
          alt='Pasandu Vihansith, arms folded, outdoors'
          width={1440}
          height={1400}
          widths={[480, 960, 1440]}
          sizes='(min-width: 900px) 58vw, 100vw'
          priority
          sx={{
            display: 'block',
            objectFit: 'cover',
            objectPosition: '50% 100%',
            position: { md: 'absolute' },
            right: 0,
            top: 0,
            width: { xs: '100%', md: '58%' },
            height: { xs: 'auto', md: '100%' },
            maskImage: {
              xs: 'linear-gradient(to bottom, transparent, #000 22%)',
              md: 'linear-gradient(to right, transparent, #000 34%)',
            },
          }}
        />
      </Box>

      <Section id='work' title='Work you can check' tone='paper'>
        {projects.slice(0, 2).map(project => (
          <ProjectEntry key={project.slug} project={project} />
        ))}
        <MoreLink href='/project/'>See all projects</MoreLink>
      </Section>

      <Section id='experience' title='Experience'>
        {jobs.map(job => (
          <JobEntry key={job.employer} job={job} />
        ))}
        <MoreLink href='/about/'>
          Read about each role, education and skills
        </MoreLink>
      </Section>
      <Contact />
    </Layout>
  );
}
