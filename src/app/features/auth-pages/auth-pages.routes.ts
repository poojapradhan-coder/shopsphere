import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { RegisterComponent } from './register/register';

export const authPagesRoutes: Routes = [
  { path: 'login', component: LoginComponent, title: 'ShopSphere | Sign in' },
  { path: 'register', component: RegisterComponent, title: 'ShopSphere | Create account' },
];
