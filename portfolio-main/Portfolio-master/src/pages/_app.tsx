import CssBaseline from '@mui/material/CssBaseline';
import GlobalStyles from '@mui/material/GlobalStyles';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { AppCacheProvider } from '@mui/material-nextjs/v14-pagesRouter';
import type { AppProps } from 'next/app';
import { Archivo } from 'next/font/google';
import { siteThemeOptions } from '../../design-system';

const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  display: 'swap',
});
const theme = createTheme(siteThemeOptions);

export default function App(props: AppProps) {
  const { Component, pageProps } = props;
  return (
    <AppCacheProvider {...props}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <GlobalStyles
          styles={{ ':root': { '--font-archivo': archivo.style.fontFamily } }}
        />
        <Component {...pageProps} />
      </ThemeProvider>
    </AppCacheProvider>
  );
}
