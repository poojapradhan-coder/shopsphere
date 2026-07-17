import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CardComponent } from '../../../shared/components/card/card';
import { OrderStore } from '../../../state/order/order.store';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-admin-orders',
  standalone: true,
  imports: [CommonModule, RouterLink, CardComponent],
  templateUrl: './admin-orders.html',
  styleUrl: './admin-orders.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminOrdersComponent {
  private readonly orderStore = inject(OrderStore);
  private readonly auth = inject(AuthService);

  protected readonly orders = this.orderStore.orders;
  protected readonly statuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled'] as const;
  protected readonly canUpdate = computed(() => this.auth.currentUser()?.role === 'admin');

  protected updateStatus(orderId: string, event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.orderStore.updateStatus(orderId, target.value as any);
  }
}
