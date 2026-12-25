import { Routes } from '@angular/router';
import { HomePage } from './pages/home';

export const routes: Routes = [
  { path: '', component: HomePage, title: 'Andrei-Ioan Bleahu · Data Scientist' },
  {
    path: 'education',
    title: 'Education · Andrei-Ioan Bleahu',
    loadComponent: () => import('./pages/education').then((m) => m.EducationPage),
  },
  {
    path: 'portfolio',
    title: 'Projects · Andrei-Ioan Bleahu',
    loadComponent: () => import('./pages/projects').then((m) => m.ProjectsPage),
  },
  {
    path: 'blog',
    title: 'Data Science Corner · Andrei-Ioan Bleahu',
    loadComponent: () => import('./pages/blog').then((m) => m.BlogPage),
  },
  { path: '**', redirectTo: '' },
];
