import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';
import { shell } from './Layout';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  tone?: 'sky' | 'paper';
}

export default function Section({
  id,
  title,
  children,
  tone = 'sky',
}: SectionProps) {
  return (
    <Box
      component='section'
      aria-labelledby={id}
      sx={{
        bgcolor: tone === 'paper' ? 'background.paper' : 'background.default',
        paddingBlock: 'clamp(56px, 8vw, 104px)',
      }}
    >
      <Box sx={shell}>
        <Typography
          id={id}
          variant='h2'
          sx={{ marginBottom: 'clamp(28px, 4vw, 48px)' }}
        >
          {title}
        </Typography>
        {children}
      </Box>
    </Box>
  );
}

export function PageIntro({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <Box
      sx={{
        ...shell,
        paddingTop: 'clamp(40px, 6vw, 80px)',
        paddingBottom: 'clamp(40px, 5vw, 64px)',
      }}
    >
      <Typography
        variant='h1'
        sx={{
          fontSize: 'clamp(2.25rem, 1.5rem + 3vw, 4rem)',
          maxWidth: '16ch',
          marginBottom: 3,
        }}
      >
        {title}
      </Typography>
      <Box sx={{ maxWidth: '62ch', fontSize: '1.1875rem', lineHeight: 1.55 }}>
        {children}
      </Box>
    </Box>
  );
}
