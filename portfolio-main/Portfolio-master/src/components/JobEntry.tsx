import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { Job } from '@/content/profile';

export default function JobEntry({
  job,
  detailed = false,
}: {
  job: Job;
  detailed?: boolean;
}) {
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
        <Typography variant='h3'>{job.employer}</Typography>
        <Typography color='text.secondary'>{job.period}</Typography>
      </Box>
      <Box sx={{ maxWidth: '62ch' }}>
        <Typography sx={{ fontWeight: 700 }}>{job.title}</Typography>
        <Typography>{job.summary}</Typography>
        {detailed && (
          <Box component='ul' sx={{ paddingLeft: '1.2em', marginBlock: 2 }}>
            {job.points.map(point => (
              <Typography
                component='li'
                key={point}
                sx={{ marginBottom: 0.75 }}
              >
                {point}
              </Typography>
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}
