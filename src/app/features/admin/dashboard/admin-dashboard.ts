import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({ selector: 'app-admin-dashboard', imports: [RouterLink], templateUrl: './admin-dashboard.html', styleUrl: './admin-dashboard.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class AdminDashboardComponent {
  protected readonly auth = inject(AuthService);
  protected logout(): void { this.auth.logout(); }
}
