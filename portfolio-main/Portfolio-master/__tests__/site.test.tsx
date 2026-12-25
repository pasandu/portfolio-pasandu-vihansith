import { existsSync, readFileSync } from 'fs';
import { join } from 'path';
import { fireEvent, render, screen } from '@testing-library/react';
import BeeCheck, { outcomes } from '@/components/BeeCheck';
import { person, projects } from '@/content/profile';
import { ROUTES, SITE_URL, generateProfilePageJsonLd } from '@/lib/seo';

const root = join(__dirname, '..');
const read = (path: string) => readFileSync(join(root, path), 'utf8');

test('the sitemap lists exactly the public routes', () => {
  const listed = [...read('public/sitemap.xml').matchAll(/<loc>(.*?)<\/loc>/g)];
  expect(listed.map(match => match[1])).toEqual(
    ROUTES.map(route => `${SITE_URL}${route}`)
  );
});

test('every route has a page', () => {
  for (const route of ROUTES) {
    const base = `src/pages${route}`.replace(/\/$/, '');
    expect(
      existsSync(join(root, `${base}.tsx`)) ||
        existsSync(join(root, base, 'index.tsx'))
    ).toBe(true);
  }
});

test('the CV, share image and portrait exist', () => {
  for (const file of [
    person.cv,
    '/og-image.jpg',
    '/favicon.png',
    '/images/portrait-960.webp',
  ]) {
    expect(existsSync(join(root, 'public', file))).toBe(true);
  }
});

test('project pages point at real routes', () => {
  const pages = projects.flatMap(project => project.page ?? []);
  expect(ROUTES).toEqual(expect.arrayContaining(pages));
});

test('the CV PDF links to the code of each project on it', () => {
  const pdf = readFileSync(join(root, 'public', person.cv), 'latin1');
  for (const { repo } of projects.slice(0, 3)) {
    expect(pdf).toContain(`(${repo})`);
  }
  expect(pdf).not.toContain('vercel.app/project/');
});

test('structured data identifies the person and their profiles', () => {
  const { mainEntity } = generateProfilePageJsonLd();
  expect(mainEntity.name).toBe('Pasandu Vihansith');
  expect(mainEntity.sameAs).toEqual([person.github, person.linkedin]);
});

test('the bee check skips the disease model when there is no bee', () => {
  render(<BeeCheck />);
  fireEvent.click(screen.getByRole('button', { name: 'Not a bee' }));
  expect(screen.getByText(outcomes[0].second)).toBeInTheDocument();
  expect(screen.queryByText(outcomes[2].advice)).not.toBeInTheDocument();
});
