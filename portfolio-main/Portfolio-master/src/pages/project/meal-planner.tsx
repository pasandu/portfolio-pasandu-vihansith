import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import CaseStudy, { Chapter, Prose } from '@/components/CaseStudy';

const endpoints = [
  ['POST /meals', 'Add a meal with its photos'],
  ['GET /meals', 'List meals, or only those for one dietary preference'],
  ['GET /meals/{id}/data', 'Load one meal for editing'],
  ['GET /meals/{id}/images', 'Load the photos for a meal'],
  ['PUT /meals/{id}', 'Update a meal'],
  ['DELETE /meals/{id}', 'Remove a meal'],
] as const;

export default function MealPlanner() {
  return (
    <CaseStudy
      slug='meal-planner'
      path='/project/meal-planner/'
      title='Spring Boot and React meal planner | Pasandu Vihansith'
      description='A meal planning feature with a Spring Boot REST API, MySQL and React: photo upload, dietary filters and full editing. Built by Pasandu Vihansith.'
      languages={['Java', 'JavaScript']}
    >
      <Chapter title='The API'>
        <Prose>
          The React pages talk to a Spring Boot REST API. Controllers handle the
          requests, a service layer does the work, and Spring Data JPA stores
          meals in MySQL.
        </Prose>
        <Box component='dl' sx={{ margin: 0, marginTop: 4 }}>
          {endpoints.map(([route, purpose]) => (
            <Box
              key={route}
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '4fr 8fr' },
                columnGap: 6,
                paddingBlock: 1.75,
                borderTop: 2,
                borderColor: 'divider',
              }}
            >
              <Typography component='dt' sx={{ fontWeight: 700 }}>
                {route}
              </Typography>
              <Typography component='dd' sx={{ margin: 0 }}>
                {purpose}
              </Typography>
            </Box>
          ))}
        </Box>
      </Chapter>
      <Chapter title='What still needs work'>
        <Prose>
          Photos are stored in the database, which makes every backup and query
          heavier. They belong in file storage, with only the address kept in
          MySQL. The API also needs sign-in, so that people can only change
          their own meals.
        </Prose>
      </Chapter>
    </CaseStudy>
  );
}
