import { Routes } from '@angular/router';
import { CustomerLayoutComponent } from './layouts/customer-layout/customer-layout';

export const routes: Routes = [
  {
    path: '',
    component: CustomerLayoutComponent,
    children: [
      {
        path: '',
        loadChildren: () => import('./features/storefront/storefront.routes').then((module) => module.storefrontRoutes),
      },
      { path: 'auth', loadChildren: () => import('./features/auth-pages/auth-pages.routes').then((module) => module.authPagesRoutes) },
    ],
  },
  { path: 'admin', loadChildren: () => import('./features/admin/admin.routes').then((module) => module.adminRoutes) },
  { path: '**', redirectTo: '' },
];
