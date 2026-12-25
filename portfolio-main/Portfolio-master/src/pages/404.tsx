import Link from '@mui/material/Link';
import NextLink from 'next/link';
import Layout from '@/components/Layout';
import { PageIntro } from '@/components/Section';
import Seo from '@/components/Seo';

export default function NotFound() {
  return (
    <Layout>
      <Seo
        title='Page not found | Pasandu Vihansith'
        description='This page does not exist.'
      />
      <PageIntro title='This page does not exist'>
        The address may have a typo.{' '}
        <Link component={NextLink} href='/'>
          Go to the home page
        </Link>
      </PageIntro>
    </Layout>
  );
}
