import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import { useRouter } from 'next/router';
import type { ReactNode } from 'react';
import { person } from '@/content/profile';
import { tokens } from '../../design-system';

const nav = [
  { label: 'Work', href: '/project/' },
  { label: 'About', href: '/about/' },
  { label: 'CV', href: '/resume/' },
];

export const shell = {
  width: '100%',
  maxWidth: tokens.layout.maxWidth,
  marginInline: 'auto',
  paddingInline: { xs: '20px', sm: '32px' },
} as const;

/** Print hides everything marked with this, so the CV page prints clean. */
export const screenOnly = { '@media print': { display: 'none' } } as const;

const barLink = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 44,
  color: 'text.primary',
  textDecoration: 'none',
  '&:hover, &[aria-current]': { textDecoration: 'underline' },
} as const;

export default function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useRouter();
  return (
    <>
      <Link
        href='#main'
        sx={{
          position: 'absolute',
          left: 12,
          top: -80,
          zIndex: 10,
          padding: '12px 16px',
          bgcolor: 'background.paper',
          '&:focus': { top: 12 },
        }}
      >
        Skip to content
      </Link>
      <Box
        component='header'
        sx={{ position: 'relative', zIndex: 2, ...screenOnly }}
      >
        <Box
          sx={{
            ...shell,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
            paddingBlock: '14px',
          }}
        >
          <Link
            component={NextLink}
            href='/'
            sx={{ ...barLink, fontWeight: 700 }}
          >
            {person.name}
          </Link>
          <Box
            component='nav'
            aria-label='Main'
            sx={{ display: 'flex', gap: { xs: '18px', sm: '32px' } }}
          >
            {nav.map(item => (
              <Link
                key={item.href}
                component={NextLink}
                href={item.href}
                aria-current={
                  `${pathname}/`.startsWith(item.href) ? 'page' : undefined
                }
                sx={barLink}
              >
                {item.label}
              </Link>
            ))}
          </Box>
        </Box>
      </Box>
      <Box
        component='main'
        id='main'
        tabIndex={-1}
        sx={{ '&:focus': { outline: 'none' } }}
      >
        {children}
      </Box>
      <Box
        component='footer'
        sx={{ bgcolor: 'text.primary', color: 'common.white', ...screenOnly }}
      >
        <Box
          sx={{
            ...shell,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            columnGap: 6,
            rowGap: 1,
            paddingBlock: '28px',
          }}
        >
          <Typography variant='body2' sx={{ alignSelf: 'center' }}>
            {person.name}, {person.country}
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', columnGap: '28px' }}>
            {[
              { label: 'Email', href: `mailto:${person.email}` },
              { label: 'LinkedIn', href: person.linkedin },
              { label: 'GitHub', href: person.github },
            ].map(item => (
              <Link
                key={item.label}
                href={item.href}
                sx={{ ...barLink, color: 'inherit' }}
              >
                {item.label}
              </Link>
            ))}
          </Box>
        </Box>
      </Box>
    </>
  );
}
