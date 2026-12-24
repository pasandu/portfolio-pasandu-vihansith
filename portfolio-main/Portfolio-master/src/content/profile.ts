/**
 * Every fact on the site, in one place. Pages, the CV and the structured data
 * all read from here. Only add what can be backed up in an interview.
 */

export const person = {
  name: 'Pasandu Vihansith',
  givenName: 'Pasandu',
  familyName: 'Vihansith',
  role: 'Full-stack developer',
  country: 'Sri Lanka',
  email: 'pasanvihansa20@gmail.com',
  phone: '+94 77 506 3318',
  github: 'https://github.com/pasandu',
  linkedin: 'https://www.linkedin.com/in/pasandu-vihansith-0a0907217/',
  cv: '/Pasandu_Vihansith_CV.pdf',
  summary:
    'Full-stack developer with a BSc (Hons) in Information Technology from SLIIT. Built a MERN web application for data centre operations at Bank of Ceylon, then spent a year in system operations keeping production servers available.',
} as const;

export const lookingFor = 'Open to full-stack and associate engineer roles';

export interface Job {
  title: string;
  employer: string;
  period: string;
  start: string;
  end: string;
  summary: string;
  points: string[];
}

export const jobs: Job[] = [
  {
    title: 'Junior System Operator',
    employer: 'Ifinity Global Company',
    period: 'August 2025 to August 2026',
    start: '2025-08',
    end: '2026-08',
    summary:
      'A year on the operations side: watching production servers, working through incidents and writing down what happened.',
    points: [
      'Monitored and managed daily system and server operations to keep services available.',
      'Helped resolve system incidents and operational issues.',
      'Supported infrastructure maintenance and troubleshooting.',
      'Worked with infrastructure teams to keep production environments stable.',
      'Maintained operational reports and system health documentation.',
    ],
  },
  {
    title: 'Full-stack Developer Intern',
    employer: 'Bank of Ceylon',
    period: 'March 2025 to August 2025',
    start: '2025-03',
    end: '2025-08',
    summary:
      'Built an internal web application that supports data centre operations and workflow management.',
    points: [
      'Developed the application on the MERN stack: MongoDB, Express.js, React and Node.js.',
      'Designed and built responsive interfaces in React.',
      'Built the REST APIs with Node.js and Express.js.',
      'Designed the MongoDB databases and the create, read, update and delete features for operational records.',
      'Gathered requirements, tested features and improved performance with the technical team.',
    ],
  },
];

export const education = [
  {
    award: 'BSc (Hons) in Information Technology',
    place: 'Sri Lanka Institute of Information Technology (SLIIT)',
    period: '2022 to 2025',
  },
  {
    award: 'G.C.E. Advanced Level',
    place: 'Rajapaksha Central College, Weeraketiya',
    period: '',
  },
];

/** Skills tied to the work that shows them. */
export const skills = [
  {
    skill: 'React and JavaScript',
    where:
      'Bank of Ceylon application, spare parts inventory, meal planner, form editor',
  },
  {
    skill: 'Node.js and Express.js',
    where: 'Bank of Ceylon REST APIs, spare parts inventory',
  },
  {
    skill: 'MongoDB',
    where: 'Bank of Ceylon operational records, spare parts inventory',
  },
  { skill: 'Java and Spring Boot', where: 'Meal planner API' },
  { skill: 'MySQL', where: 'Meal planner data, through Spring Data JPA' },
  { skill: 'Python and Flask', where: 'Bee health check service' },
  { skill: 'TypeScript', where: 'Bee health check page' },
  {
    skill: 'Server operations and incident support',
    where: 'Ifinity Global Company',
  },
];

export const alsoFamiliar = [
  'C',
  'C++',
  'PHP',
  'SQLite',
  'Oracle DB',
  'Tailwind CSS',
  'Git',
  'Postman',
];

export interface Project {
  slug: string;
  title: string;
  summary: string;
  role: string;
  stack: string[];
  /** Path of the case study page, when there is one. */
  page?: string;
  links: { label: string; href: string }[];
}

const beeRepo = 'https://github.com/ShehanGit/bee-hive-management-system';

export const projects: Project[] = [
  {
    slug: 'bee-health',
    title: 'Bee health check',
    summary:
      'Upload a photo of a bee and get back whether it looks healthy, has varroa mites or shows signs of wax moth, with advice for the beekeeper.',
    role: 'I wrote this part of a four-person hive management project: the Flask service and the page that uses it.',
    stack: ['Python', 'Flask', 'TensorFlow Lite', 'React', 'TypeScript'],
    page: '/project/bee-health/',
    links: [
      {
        label: 'My commits on GitHub',
        href: `${beeRepo}/commits?author=pasandu`,
      },
      { label: 'Full project on GitHub', href: beeRepo },
    ],
  },
  {
    slug: 'meal-planner',
    title: 'Meal planner for a gym community app',
    summary:
      'Members add meals with photos, ingredients and nutrition details, filter them by dietary preference, and edit or remove them later.',
    role: 'I built the meal planning feature, from the database table to the React pages.',
    stack: ['Java', 'Spring Boot', 'MySQL', 'React'],
    page: '/project/meal-planner/',
    links: [
      {
        label: 'Code on GitHub',
        href: 'https://github.com/pasandu/socialmedia-application',
      },
    ],
  },
  {
    slug: 'spare-parts',
    title: 'Vehicle spare parts inventory',
    summary:
      'Keeps track of spare parts, suppliers and warranty claims, with image upload for parts.',
    role: 'I built it on the MERN stack with REST APIs.',
    stack: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    links: [],
  },
  {
    slug: 'form-editor',
    title: 'Form editor',
    summary:
      'Build a form from welcome screens, text inputs, dropdowns, checkboxes and radio buttons, and see each field as you edit it.',
    role: 'A solo front-end exercise.',
    stack: ['React', 'CSS'],
    links: [
      {
        label: 'Code on GitHub',
        href: 'https://github.com/pasandu/Form-Editor-Screen-using-React',
      },
    ],
  },
];
