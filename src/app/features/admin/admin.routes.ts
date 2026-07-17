import { Routes } from '@angular/router';
import { roleGuard } from '../../core/auth/role.guard';
import { AdminDashboardComponent } from './dashboard/admin-dashboard';

export const adminRoutes: Routes = [
  { path: '', component: AdminDashboardComponent, canMatch: [roleGuard(['seller', 'admin'])], title: 'ShopSphere | Admin dashboard' },
];
