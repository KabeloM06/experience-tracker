import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then(
        (component) => component.HomeComponent,
      ),
    title: 'Home | Experience Tracker',
  },
  {
    path: 'progress',
    loadComponent: () =>
      import('./features/progress-dashboard/progress-dashboard.component').then(
        (component) => component.ProgressDashboardComponent,
      ),
    title: 'Progress Dashboard | Experience Tracker',
  },
];