import { Routes } from '@angular/router';
import { ProductDetailComponent } from './product-detail/product-detail';
import { ProductListComponent } from './product-list/product-list';
import { productResolver } from './product-detail/product.resolver';
import { CartComponent } from './cart/cart';

export const storefrontRoutes: Routes = [
  { path: '', component: ProductListComponent, title: 'ShopSphere | Discover' },
  { path: 'products', component: ProductListComponent, title: 'ShopSphere | Products' },
  { path: 'cart', component: CartComponent, title: 'ShopSphere | Cart' },
  {
    path: 'products/:slug',
    component: ProductDetailComponent,
    resolve: { product: productResolver },
    title: 'ShopSphere | Product details',
  },
];
