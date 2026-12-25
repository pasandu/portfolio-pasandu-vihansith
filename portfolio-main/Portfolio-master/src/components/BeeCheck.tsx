import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import { tokens } from '../../design-system';

/** Labels and advice copied from DISEASE_CLASSES in the project's app.py. */
export const outcomes = [
  {
    label: 'Not a bee',
    second: 'Skipped. The disease model never sees the photo.',
    advice: 'No diagnosis is returned.',
  },
  {
    label: 'Healthy',
    second: 'Highest score: healthy',
    advice: 'The bee is healthy. No action needed.',
  },
  {
    label: 'Varroa',
    second: 'Highest score: varroa',
    advice:
      'Varroa mite detected. Recommendation: Use miticides like Apivar or formic acid treatment.',
  },
  {
    label: 'Wax moth',
    second: 'Highest score: wax moth',
    advice:
      'Wax moth detected. Recommendation: Remove affected combs and freeze them to kill larvae.',
  },
] as const;

export default function BeeCheck() {
  const [selected, setSelected] = useState<number>(2);
  const outcome = outcomes[selected] ?? outcomes[0];
  const isBee = selected !== 0;

  const steps = [
    {
      title: 'Is there a bee?',
      text: isBee
        ? 'Yes, the first model scores it above 0.6.'
        : 'No, the first model scores it 0.6 or lower.',
      active: true,
    },
    { title: 'Is it sick?', text: outcome.second, active: isBee },
    { title: 'What comes back', text: outcome.advice, active: true },
  ];

  return (
    <Box>
      <Typography
        id='bee-check-label'
        sx={{ fontWeight: 700, marginBottom: 1.5 }}
      >
        Choose what is in the photo
      </Typography>
      <Box
        role='group'
        aria-labelledby='bee-check-label'
        sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, marginBottom: 3 }}
      >
        {outcomes.map((item, index) => (
          <ButtonBase
            key={item.label}
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            sx={{
              minHeight: 48,
              paddingInline: 2.5,
              borderRadius: '24px',
              border: 2,
              borderColor: 'text.primary',
              fontSize: '1rem',
              fontWeight: 600,
              '&[aria-pressed="true"]': { bgcolor: tokens.colors.honey },
            }}
          >
            {item.label}
          </ButtonBase>
        ))}
      </Box>
      <Box
        component='ol'
        aria-live='polite'
        sx={{
          listStyle: 'none',
          margin: 0,
          padding: 0,
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr 1.4fr' },
          borderRadius: `${tokens.radius.media}px`,
          overflow: 'hidden',
          border: 2,
          borderColor: 'text.primary',
        }}
      >
        {steps.map((step, index) => (
          <Box
            component='li'
            key={step.title}
            sx={{
              padding: 3,
              minHeight: { md: 184 },
              borderStyle: 'solid',
              borderColor: 'text.primary',
              borderWidth: 0,
              borderLeftWidth: { md: index ? 2 : 0 },
              borderTopWidth: { xs: index ? 2 : 0, md: 0 },
              bgcolor: step.active ? 'background.paper' : 'divider',
            }}
          >
            <Typography variant='h3' sx={{ marginBottom: 1 }}>
              {step.title}
            </Typography>
            <Typography>{step.text}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
