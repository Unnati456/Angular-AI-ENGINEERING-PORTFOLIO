import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
  { path: 'code-review', loadComponent: () => import('./features/code-review/code-review.component').then(m => m.CodeReviewComponent) },
  { path: '**', redirectTo: '' }
];
