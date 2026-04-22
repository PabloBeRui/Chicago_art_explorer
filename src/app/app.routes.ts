import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
        loadComponent: () =>
      import('./features/gallery/gallery-list/gallery-list').then((m) => m.GalleryList),
  },
  {
    // default redirect
    path: '**',
    redirectTo: '',
  },
];
