import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import BeeCheck from '@/components/BeeCheck';
import CaseStudy, { Chapter, Prose } from '@/components/CaseStudy';

const written = [
  'A Flask endpoint that accepts a photo, resizes it to what each TensorFlow Lite model expects, and returns the result as JSON.',
  'Error replies for a missing file, an unreadable image and a failed prediction.',
  'The React and TypeScript page: drag and drop upload, image type and 10 MB size checks, preview, loading and error states, and the result with its advice.',
];

export default function BeeHealth() {
  return (
    <CaseStudy
      slug='bee-health'
      path='/project/bee-health/'
      title='Bee disease detection with Flask and TensorFlow Lite | Pasandu Vihansith'
      description='How a two-model Flask service checks a photo for a bee, then for varroa or wax moth, and returns advice to the beekeeper. Built by Pasandu Vihansith.'
      languages={['Python', 'TypeScript']}
    >
      <Chapter title='Two questions, in order'>
        <Prose>
          A disease model will label any picture it is given, including one with
          no bee in it. So the service asks a simpler question first, and only
          runs the disease model when the answer is yes.
        </Prose>
        <Box sx={{ marginTop: 4 }}>
          <BeeCheck />
        </Box>
      </Chapter>
      <Chapter title='What I wrote'>
        <Box
          component='ul'
          sx={{ maxWidth: '62ch', paddingLeft: '1.2em', margin: 0 }}
        >
          {written.map(item => (
            <Typography component='li' key={item} sx={{ marginBottom: 1.25 }}>
              {item}
            </Typography>
          ))}
        </Box>
      </Chapter>
      <Chapter title='What still needs work'>
        <Prose>
          The page calls the service at a fixed local address, so for now it
          only runs on a developer’s machine. That address belongs in
          configuration. The 0.6 cut-off needs tests too, because that one
          number decides whether a beekeeper gets a diagnosis at all.
        </Prose>
      </Chapter>
    </CaseStudy>
  );
}
