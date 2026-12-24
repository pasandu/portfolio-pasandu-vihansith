import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { person } from '@/content/profile';
import { tokens } from '../../design-system';
import { screenOnly, shell } from './Layout';

export default function Contact() {
  return (
    <Box
      component='section'
      aria-labelledby='contact'
      sx={{ bgcolor: tokens.colors.honey, ...screenOnly }}
    >
      <Box sx={{ ...shell, paddingBlock: 'clamp(56px, 8vw, 96px)' }}>
        <Typography id='contact' variant='h2' sx={{ maxWidth: '20ch' }}>
          Hiring for a{' '}
          <Box component='span' sx={{ whiteSpace: 'nowrap' }}>
            full-stack
          </Box>{' '}
          or associate engineer role?
        </Typography>
        <Typography
          sx={{ maxWidth: '54ch', marginBlock: 3, fontSize: '1.1875rem' }}
        >
          Email is the quickest way to reach me. Send the role description and
          I’ll reply with my availability for an interview.
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
          <Button
            variant='contained'
            href={`mailto:${person.email}?subject=Role%20for%20Pasandu%20Vihansith`}
            sx={{
              bgcolor: 'text.primary',
              '&:hover': { bgcolor: 'primary.dark' },
              overflowWrap: 'anywhere',
            }}
          >
            {person.email}
          </Button>
          <Button variant='outlined' color='inherit' href={person.linkedin}>
            Message on LinkedIn
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
