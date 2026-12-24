import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import NextLink from 'next/link';
import type { Project } from '@/content/profile';

export default function ProjectEntry({ project }: { project: Project }) {
  return (
    <Box
      component='article'
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '4fr 8fr' },
        columnGap: 6,
        rowGap: 1.5,
        paddingBlock: 4,
        borderTop: 2,
        borderColor: 'divider',
      }}
    >
      <Box>
        <Typography variant='h3'>{project.title}</Typography>
        <Typography
          variant='body2'
          color='text.secondary'
          sx={{ marginTop: 1 }}
        >
          {project.stack.join(', ')}
        </Typography>
      </Box>
      <Box sx={{ maxWidth: '62ch' }}>
        <Typography>{project.summary}</Typography>
        <Typography sx={{ marginTop: 1.5 }}>{project.role}</Typography>
        <Box
          sx={{
            display: 'flex',
            flexWrap: 'wrap',
            columnGap: 3,
            marginTop: 1,
            '& a': {
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: 44,
            },
          }}
        >
          {project.page && (
            <Link component={NextLink} href={project.page}>
              How{' '}
              {project.slug === 'bee-health'
                ? 'the bee check'
                : 'the meal planner'}{' '}
              works
            </Link>
          )}
          {project.links.map(link => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
