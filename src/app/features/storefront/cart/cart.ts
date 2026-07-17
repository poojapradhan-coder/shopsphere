import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartStore } from '../../../state/cart/cart.store';

@Component({ selector: 'app-cart', imports: [CurrencyPipe, RouterLink], templateUrl: './cart.html', styleUrl: './cart.scss', changeDetection: ChangeDetectionStrategy.OnPush })
export class CartComponent {
  protected readonly cart = inject(CartStore);
}
