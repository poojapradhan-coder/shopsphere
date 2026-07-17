import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { CartStore } from '../../../state/cart/cart.store';
import { OrderStore } from '../../../state/order/order.store';
import { CardComponent } from '../../../shared/components/card/card';
import { ModalComponent } from '../../../shared/components/modal/modal';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, CardComponent, ModalComponent],
  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckoutComponent {
  private readonly formBuilder = inject(FormBuilder);
  private readonly cart = inject(CartStore);
  private readonly orderStore = inject(OrderStore);
  private readonly router = inject(Router);

  protected readonly previewOpen = signal(false);
  protected readonly isSubmitting = signal(false);
  protected readonly errorMessage = signal('');
  protected readonly paymentMethod = signal('card');

  protected readonly form = this.formBuilder.nonNullable.group({
    shippingName: ['', Validators.required],
    shippingAddress: ['', Validators.required],
    shippingCity: ['', Validators.required],
    shippingState: ['', Validators.required],
    shippingPostalCode: ['', [Validators.required, Validators.pattern(/^\d{5}(-\d{4})?$/)]],
    shippingCountry: ['United States', Validators.required],
    paymentMethod: ['card', Validators.required],
    cardNumber: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
    cardExpiry: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/(\d{2})$/)]],
    cardCvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
    paypalEmail: ['', [Validators.email]],
  });

  protected readonly cartItems = computed(() => this.cart.items());
  protected readonly cartTotal = this.cart.total;

  constructor() {
    this.form.get('paymentMethod')?.valueChanges.subscribe((value) => this.updatePaymentValidators(value ?? 'card'));
    this.updatePaymentValidators(this.form.get('paymentMethod')?.value ?? 'card');
  }

  protected get shippingAddressValue(): string {
    const value = this.form.getRawValue();
    return `${value.shippingName}, ${value.shippingAddress}, ${value.shippingCity}, ${value.shippingState} ${value.shippingPostalCode}, ${value.shippingCountry}`;
  }

  protected openPreview(): void {
    this.previewOpen.set(true);
  }

  protected closePreview(): void {
    this.previewOpen.set(false);
  }

  protected submit(): void {
    if (this.cartItems().length === 0) {
      this.errorMessage.set('Your cart is empty. Add items before checking out.');
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.errorMessage.set('');

    const values = this.form.getRawValue();
    const order = this.orderStore.createOrder(
      this.cartItems().map((item) => ({ product: item.product, quantity: item.quantity })),
      {
        name: values.shippingName,
        address: values.shippingAddress,
        city: values.shippingCity,
        state: values.shippingState,
        postalCode: values.shippingPostalCode,
        country: values.shippingCountry,
      },
      values.paymentMethod === 'paypal' ? `PayPal (${values.paypalEmail})` : 'Card ending ' + values.cardNumber.slice(-4),
    );

    this.cart.clear();
    this.router.navigate(['/order-confirmation', order.id]);
  }

  private updatePaymentValidators(method: string | null): void {
    const cardControls = ['cardNumber', 'cardExpiry', 'cardCvv'];
    const paypalControl = 'paypalEmail';

    if (method === 'paypal') {
      cardControls.forEach((control) => this.form.get(control)?.clearValidators());
      this.form.get(paypalControl)?.setValidators([Validators.required, Validators.email]);
    } else {
      cardControls.forEach((control) => {
        const validators = control === 'cardCvv' ? [Validators.required, Validators.pattern(/^\d{3,4}$/)] : control === 'cardExpiry' ? [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/(\d{2})$/)] : [Validators.required, Validators.pattern(/^\d{16}$/)];
        this.form.get(control)?.setValidators(validators);
      });
      this.form.get(paypalControl)?.clearValidators();
    }

    cardControls.forEach((control) => this.form.get(control)?.updateValueAndValidity({ onlySelf: true }));
    this.form.get(paypalControl)?.updateValueAndValidity({ onlySelf: true });
  }
}
