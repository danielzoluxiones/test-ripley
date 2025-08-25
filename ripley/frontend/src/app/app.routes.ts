import { Routes } from '@angular/router';
import { AppComponent } from './app.component';

export const routes: Routes = [
  {
    path: 'auth',
    loadComponent: () => import('./auth/login-page/login-page.component').then((m) => m.LoginPageComponent),
  },
   {
    path: '',
    //canActivate: [authGuard],
    loadComponent: () =>
      import('./layouts/layout.component').then(m => m.layoutPageComponent),
    children: [
      {
        path: 'user',
        loadComponent: () =>
          import('./layouts/pages/user-page/user-page.component').then(m => m.UserPageComponent),
      },
       {
        path: 'product',
        loadComponent: () =>
          import('./layouts/pages/product-page/product-page.component').then(m => m.ProductPageComponent),
      },
      { path: '', redirectTo: 'user', pathMatch: 'full' },
    ],
  },
  { path: '**', redirectTo: 'auth' }, // fallback
];
