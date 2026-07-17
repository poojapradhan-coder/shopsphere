import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../../shared/components/card/card';
import { ProductStore } from '../../../state/product/product.store';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-admin-inventory',
  standalone: true,
  imports: [CommonModule, RouterLink, CardComponent],
  templateUrl: './admin-inventory.html',
  styleUrl: './admin-inventory.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminInventoryComponent {
  private readonly productStore = inject(ProductStore);
  private readonly auth = inject(AuthService);

  protected readonly products = this.productStore.products;
  protected readonly isSeller = computed(() => this.auth.hasRole(['seller', 'admin']));
}
