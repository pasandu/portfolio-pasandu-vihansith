import Head from 'next/head';
import { person } from '@/content/profile';
import { OG_IMAGE, type Route, SITE_URL } from '@/lib/seo';

interface SeoProps {
  title: string;
  description: string;
  path?: Route;
  jsonLd?: object[];
}

/** Leave `path` out for pages that must not be indexed, such as the 404. */
export default function Seo({ title, description, path, jsonLd }: SeoProps) {
  const url = path && `${SITE_URL}${path}`;
  return (
    <Head>
      <title>{title}</title>
      <meta name='viewport' content='width=device-width, initial-scale=1' />
      <meta name='description' content={description} />
      <meta name='author' content={person.name} />
      <meta
        name='robots'
        content={path ? 'index, follow, max-image-preview:large' : 'noindex'}
      />
      {url && <link rel='canonical' href={url} />}
      {url && <meta property='og:url' content={url} />}
      <meta property='og:type' content={path === '/' ? 'profile' : 'website'} />
      <meta property='og:site_name' content={person.name} />
      <meta property='og:title' content={title} />
      <meta property='og:description' content={description} />
      <meta property='og:image' content={OG_IMAGE.url} />
      <meta property='og:image:width' content={String(OG_IMAGE.width)} />
      <meta property='og:image:height' content={String(OG_IMAGE.height)} />
      <meta property='og:image:alt' content={OG_IMAGE.alt} />
      <meta name='twitter:card' content='summary_large_image' />
      {jsonLd?.map((item, index) => (
        <script
          key={index}
          type='application/ld+json'
          // eslint-disable-next-line react/no-danger -- static data from profile.ts
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, '\\u003c'),
          }}
        />
      ))}
    </Head>
  );
}
