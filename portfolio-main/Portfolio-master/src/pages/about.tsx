import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Contact from '@/components/Contact';
import JobEntry from '@/components/JobEntry';
import Layout from '@/components/Layout';
import Section, { PageIntro } from '@/components/Section';
import Seo from '@/components/Seo';
import { alsoFamiliar, education, jobs, skills } from '@/content/profile';
import { generateBreadcrumbJsonLd } from '@/lib/seo';

export default function About() {
  return (
    <Layout>
      <Seo
        title='About Pasandu Vihansith | Experience, education and skills'
        description='Pasandu Vihansith’s experience at Bank of Ceylon and Ifinity Global Company, IT degree from SLIIT, and the projects behind each skill.'
        path='/about/'
        jsonLd={[
          generateBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about/' },
          ]),
        ]}
      />
      <PageIntro title='From writing the app to watching the server'>
        I’m a developer from Sri Lanka with an IT degree from SLIIT. At Bank of
        Ceylon I built a web application that supports data centre operations.
        Then I joined an operations team and saw the other side: what happens to
        software after it ships. Outside work I like games and travelling.
      </PageIntro>
      <Section id='experience' title='Experience' tone='paper'>
        {jobs.map(job => (
          <JobEntry key={job.employer} job={job} detailed />
        ))}
      </Section>
      <Section id='skills' title='Skills, and where I used them'>
        <Box component='dl' sx={{ margin: 0 }}>
          {skills.map(item => (
            <Box
              key={item.skill}
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '4fr 8fr' },
                columnGap: 6,
                paddingBlock: 2,
                borderTop: 2,
                borderColor: 'divider',
              }}
            >
              <Typography component='dt' sx={{ fontWeight: 700 }}>
                {item.skill}
              </Typography>
              <Typography component='dd' sx={{ margin: 0 }}>
                {item.where}
              </Typography>
            </Box>
          ))}
        </Box>
        <Typography sx={{ marginTop: 3, maxWidth: '62ch' }}>
          I’ve also worked with {alsoFamiliar.slice(0, -1).join(', ')} and{' '}
          {alsoFamiliar[alsoFamiliar.length - 1]}.
        </Typography>
      </Section>
      <Section id='education' title='Education' tone='paper'>
        {education.map(item => (
          <Box key={item.award} sx={{ marginBottom: 3 }}>
            <Typography variant='h3'>{item.award}</Typography>
            <Typography>{item.place}</Typography>
            {item.period && (
              <Typography color='text.secondary'>{item.period}</Typography>
            )}
          </Box>
        ))}
      </Section>
      <Contact />
    </Layout>
  );
}
