import {
  DocumentHeadTags,
  type DocumentHeadTagsProps,
  documentGetInitialProps,
} from '@mui/material-nextjs/v14-pagesRouter';
import {
  type DocumentContext,
  type DocumentProps,
  Head,
  Html,
  Main,
  NextScript,
} from 'next/document';
import { tokens } from '../../design-system';

export default function Document(props: DocumentProps & DocumentHeadTagsProps) {
  return (
    <Html lang='en'>
      <Head>
        <meta name='theme-color' content={tokens.colors.sky} />
        {/* Google Search Console checks this regularly. Keep it. */}
        <meta
          name='google-site-verification'
          content='ksq0zF-UF44z88li1Dfo3_jmGhi0JBVaOXaU4qdzOig'
        />
        <link rel='icon' href='/favicon.svg' type='image/svg+xml' />
        <link rel='icon' href='/favicon.png' type='image/png' sizes='192x192' />
        <link rel='apple-touch-icon' href='/favicon.png' />
        <link rel='manifest' href='/manifest.json' />
        <DocumentHeadTags {...props} />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

Document.getInitialProps = (ctx: DocumentContext) =>
  documentGetInitialProps(ctx);
