import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { UserRole } from '../../shared/models/user.model';

export const roleGuard = (roles: UserRole[]): CanMatchFn => () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.hasRole(roles) ? true : router.createUrlTree(['/']);
};
