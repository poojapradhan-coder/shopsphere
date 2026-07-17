import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../../shared/models/product.model';
import { CartStore } from '../../../state/cart/cart.store';

@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly cart = inject(CartStore);
  protected readonly quantity = signal(1);
  protected readonly product = this.route.snapshot.data['product'] as Product | undefined;

  protected increaseQuantity(): void {
    if (this.product && this.quantity() < this.product.stock) this.quantity.update((value) => value + 1);
  }

  protected decreaseQuantity(): void {
    this.quantity.update((value) => Math.max(1, value - 1));
  }

  protected addToCart(): void {
    if (this.product) this.cart.add(this.product, this.quantity());
  }
}
