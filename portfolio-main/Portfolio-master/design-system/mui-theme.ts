import type { ThemeOptions } from '@mui/material/styles';
import { tokens } from './tokens';

const { colors, radius, width } = tokens;

const heading = {
  fontStretch: width.wide,
  fontWeight: 700,
  letterSpacing: '-0.02em',
  textWrap: 'balance',
} as const;

export const siteThemeOptions: ThemeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: colors.ultramarine,
      dark: colors.ultramarineDark,
      contrastText: colors.white,
    },
    background: { default: colors.sky, paper: colors.white },
    text: { primary: colors.ink, secondary: colors.foliage },
    divider: colors.haze,
  },
  shape: { borderRadius: radius.control },
  typography: {
    fontFamily: 'var(--font-archivo), "Helvetica Neue", Arial, sans-serif',
    h1: {
      ...heading,
      fontSize: 'clamp(2.5rem, 1.5rem + 4.4vw, 5rem)',
      lineHeight: 1,
      letterSpacing: '-0.035em',
    },
    h2: {
      ...heading,
      fontSize: 'clamp(1.75rem, 1.35rem + 1.7vw, 2.75rem)',
      lineHeight: 1.1,
    },
    h3: {
      ...heading,
      fontSize: 'clamp(1.25rem, 1.15rem + 0.45vw, 1.5rem)',
      lineHeight: 1.25,
      letterSpacing: '-0.01em',
    },
    body1: { fontSize: '1.0625rem', lineHeight: 1.6 },
    body2: { fontSize: '0.9375rem', lineHeight: 1.55 },
    button: { textTransform: 'none', fontWeight: 600, fontSize: '1rem' },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: true },
      styleOverrides: {
        root: { minHeight: 48, paddingInline: 22 },
        outlined: { borderWidth: 2, '&:hover': { borderWidth: 2 } },
      },
    },
    MuiLink: {
      defaultProps: { underline: 'always' },
      styleOverrides: {
        root: {
          fontWeight: 600,
          textUnderlineOffset: '0.2em',
          textDecorationThickness: '0.08em',
          textDecorationColor: 'currentColor',
        },
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: { scrollBehavior: 'smooth', scrollPaddingTop: 24 },
        body: { WebkitFontSmoothing: 'antialiased' },
        ':focus-visible': {
          outline: `3px solid ${colors.ultramarine}`,
          outlineOffset: 3,
          borderRadius: 3,
        },
        '::selection': { background: colors.honey, color: colors.ink },
        '@media (prefers-reduced-motion: reduce)': {
          html: { scrollBehavior: 'auto' },
          '*, *::before, *::after': {
            animation: 'none !important',
            transition: 'none !important',
          },
        },
      },
    },
  },
};
