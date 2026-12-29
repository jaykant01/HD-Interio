import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'HD Interio | Interior design studio',
    loadComponent: () => import('./pages/home/home'),
  },
  {
    path: 'consultation',
    title: 'Book a consultation | HD Interio',
    loadComponent: () => import('./pages/consultation/consultation'),
  },
  {
    path: 'process',
    title: 'Our process | HD Interio',
    loadComponent: () => import('./pages/process/process'),
  },
  {
    path: 'projects',
    title: 'Past projects | HD Interio',
    loadComponent: () => import('./pages/projects/projects'),
  },
  {
    path: 'about',
    title: 'About us | HD Interio',
    loadComponent: () => import('./pages/about/about'),
  },
  {
    path: 'testimonials',
    title: 'Testimonials | HD Interio',
    loadComponent: () => import('./pages/testimonials/testimonials'),
  },
  { path: '**', redirectTo: '' },
];
