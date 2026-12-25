/**
 * Site-wide text and links: the top bar, the footer and the contact details.
 * Edit the strings here; the layout picks them up.
 */
export const site = {
  wordmark: 'AIB',
  name: 'Andrei-Ioan Bleahu',
  email: 'andreibleahu@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/andrei-ioan-bleahu-978896119/',
  github: 'https://github.com/Geist2307',
  githubUser: 'Geist2307',
  location: 'Tartu, Estonia',
  cvPath: 'assets/AIB_CV.pdf',
  cvLabel: 'Download CV',
  nav: [
    { label: 'Home', path: '/' },
    { label: 'Education', path: '/education' },
    { label: 'Projects', path: '/portfolio' },
    { label: 'Data Science Corner', path: '/blog' },
  ],
} as const;
