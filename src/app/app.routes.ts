import { Routes } from '@angular/router';

/** Chargement différé : on ne télécharge le code d'un écran que lorsqu'on y va. */
export const routes: Routes = [
  { path: '', redirectTo: 'tableau-de-bord', pathMatch: 'full' },
  {
    path: 'tableau-de-bord',
    title: 'Tableau de bord · ObsOISE',
    loadComponent: () => import('./features/dashboard/dashboard'),
  },
  {
    path: 'territoires',
    title: 'Territoires · ObsOISE',
    loadComponent: () => import('./features/territoires/liste'),
  },
  {
    path: 'territoires/:id',
    title: 'Fiche territoire · ObsOISE',
    loadComponent: () => import('./features/territoires/fiche'),
  },
  {
    path: 'indicateurs',
    title: 'Indicateurs · ObsOISE',
    loadComponent: () => import('./features/indicateurs/catalogue'),
  },
  {
    path: 'indicateurs/:code',
    title: 'Indicateur · ObsOISE',
    loadComponent: () => import('./features/indicateurs/detail'),
  },
  {
    path: 'qualite',
    title: 'Qualité des données · ObsOISE',
    loadComponent: () => import('./features/qualite/anomalies'),
  },
  {
    path: '**',
    title: 'Page introuvable · ObsOISE',
    loadComponent: () => import('./shared/not-found'),
  },
];
