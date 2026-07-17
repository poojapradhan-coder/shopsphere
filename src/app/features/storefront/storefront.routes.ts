import { Routes } from '@angular/router';
import { ProductDetailComponent } from './product-detail/product-detail';
import { ProductListComponent } from './product-list/product-list';
import { productResolver } from './product-detail/product.resolver';
import { CartComponent } from './cart/cart';
import { CheckoutComponent } from './checkout/checkout';
import { OrderConfirmationComponent } from './order-confirmation/order-confirmation';

export const storefrontRoutes: Routes = [
  { path: '', component: ProductListComponent, title: 'ShopSphere | Discover' },
  { path: 'products', component: ProductListComponent, title: 'ShopSphere | Products' },
  { path: 'cart', component: CartComponent, title: 'ShopSphere | Cart' },
  { path: 'checkout', component: CheckoutComponent, title: 'ShopSphere | Checkout' },
  { path: 'order-confirmation/:id', component: OrderConfirmationComponent, title: 'ShopSphere | Order confirmed' },
  {
    path: 'products/:slug',
    component: ProductDetailComponent,
    resolve: { product: productResolver },
    title: 'ShopSphere | Product details',
  },
];
