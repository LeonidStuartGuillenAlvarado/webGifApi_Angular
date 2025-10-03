import { Routes } from '@angular/router';

export const routes: Routes = [
  //loadComponent sirve para lazy loading de componentes
  // en pocas palabras, cargar el componente solo cuando se navega a esa ruta
  {
    path: 'dashboard',
    loadComponent: () => import('./gifs/pages/dashboard-page/dashboard-page.component'),
    //children es para rutas hijas
    //su proposito es organizar las rutas
    //estas rutas hijas se renderizan dentro del componente padre
    children: [
      {
        path: 'trending',
        loadComponent: () => import('./gifs/pages/treding-page/trending-page.component'),
      },
      {
        path: 'search',
        loadComponent: () => import('./gifs/pages/search-page/search-page.component'),
      },
      {
        path: 'history/:query',
        loadComponent: () => import('./gifs/pages/gif-history/gif-history.component'),
      },
      {
        path: '**',
        redirectTo: 'trending',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'dashboard',
  },
];
