import Contact from '@/components/Contact';
import Layout from '@/components/Layout';
import ProjectEntry from '@/components/ProjectEntry';
import Section, { PageIntro } from '@/components/Section';
import Seo from '@/components/Seo';
import { projects } from '@/content/profile';
import { generateBreadcrumbJsonLd } from '@/lib/seo';

export default function Projects() {
  return (
    <Layout>
      <Seo
        title='Projects by Pasandu Vihansith | React, Spring Boot, Flask, MERN'
        description='Projects by Pasandu Vihansith: a bee health check with Flask and TensorFlow Lite, a Spring Boot meal planner, and warranty claims for a MERN spare parts system.'
        path='/project/'
        jsonLd={[
          generateBreadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Projects', path: '/project/' },
          ]),
        ]}
      />
      <PageIntro title='Projects'>
        Each entry says what the software does and which part I wrote. Where the
        code is public, the link goes straight to it.
      </PageIntro>
      <Section id='all-projects' title='All projects' tone='paper'>
        {projects.map(project => (
          <ProjectEntry key={project.slug} project={project} />
        ))}
      </Section>
      <Contact />
    </Layout>
  );
}
