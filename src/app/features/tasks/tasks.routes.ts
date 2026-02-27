import type { Routes } from '@angular/router';

export const TASKS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/tasks-page.component').then((m) => m.TasksPageComponent),
  },
];
