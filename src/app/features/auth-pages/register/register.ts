import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({ selector: 'app-register', imports: [ReactiveFormsModule, RouterLink], templateUrl: './register.html', styleUrl: '../auth-pages.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class RegisterComponent {
  private readonly formBuilder = inject(FormBuilder); private readonly auth = inject(AuthService); private readonly router = inject(Router);
  protected readonly errorMessage = signal(''); protected readonly isSubmitting = signal(false);
  protected readonly form = this.formBuilder.nonNullable.group({ name: ['', Validators.required], email: ['', [Validators.required, Validators.email]], password: ['', [Validators.required, Validators.minLength(8)]] });
  protected submit(): void { if (this.form.invalid) { this.form.markAllAsTouched(); return; } this.isSubmitting.set(true); const { name, email, password } = this.form.getRawValue(); this.auth.register(name, email, password).subscribe({ next: () => this.router.navigateByUrl('/'), error: (error: Error) => { this.errorMessage.set(error.message); this.isSubmitting.set(false); } }); }
}
