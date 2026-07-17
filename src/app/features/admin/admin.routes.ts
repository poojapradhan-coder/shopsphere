import { Routes } from '@angular/router';
import { roleGuard } from '../../core/auth/role.guard';
import { AdminDashboardComponent } from './dashboard/admin-dashboard';
import { AdminOrdersComponent } from './orders/admin-orders';
import { AdminInventoryComponent } from './inventory/admin-inventory';
import { ProductEditorComponent } from './product-editor/product-editor';

export const adminRoutes: Routes = [
  { path: '', component: AdminDashboardComponent, canMatch: [roleGuard(['seller', 'admin'])], title: 'ShopSphere | Admin dashboard' },
  { path: 'orders', component: AdminOrdersComponent, canMatch: [roleGuard(['seller', 'admin'])], title: 'ShopSphere | Orders' },
  { path: 'inventory', component: AdminInventoryComponent, canMatch: [roleGuard(['seller', 'admin'])], title: 'ShopSphere | Inventory' },
  { path: 'products/new', component: ProductEditorComponent, canMatch: [roleGuard(['seller', 'admin'])], title: 'ShopSphere | New product' },
  { path: 'products/:id/edit', component: ProductEditorComponent, canMatch: [roleGuard(['seller', 'admin'])], title: 'ShopSphere | Edit product' },
];
