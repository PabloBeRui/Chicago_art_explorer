import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'welcome',
    title: 'ArtExplore | Bienvenido',
    loadComponent: () => import('./features/welcome/welcome').then((m) => m.WelcomeComponent),
  },
  { path: '', redirectTo: 'welcome', pathMatch: 'full' },
  {
    path: 'gallery',
    loadComponent: () =>
      import('./features/gallery/gallery-list/gallery-list').then((m) => m.GalleryListComponent),
  },
  {
    path: 'artists',
    loadComponent: () =>
      import('./features/artists/artist-list/artist-list').then((m) => m.ArtistListComponent),
  },
  {
    path: 'shop',
    loadComponent: () =>
      import('./features/shop/shop-list/shop-list').then((m) => m.ShopListComponent),
  },
  { path: '**', redirectTo: 'welcome' },
];
