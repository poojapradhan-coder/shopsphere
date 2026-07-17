import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({ selector: 'app-login', imports: [ReactiveFormsModule, RouterLink], templateUrl: './login.html', styleUrl: '../auth-pages.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class LoginComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly errorMessage = signal('');
  protected readonly isSubmitting = signal(false);
  protected readonly form = this.formBuilder.nonNullable.group({ email: ['customer@shopsphere.local', [Validators.required, Validators.email]], password: ['password123', Validators.required] });

  protected submit(): void {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    this.isSubmitting.set(true); this.errorMessage.set('');
    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe({ next: () => this.router.navigateByUrl(this.route.snapshot.queryParamMap.get('returnUrl') || '/'), error: (error: Error) => { this.errorMessage.set(error.message); this.isSubmitting.set(false); } });
  }
}
