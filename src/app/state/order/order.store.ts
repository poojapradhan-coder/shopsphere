import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Order } from '../../shared/models/order.model';
import { Product } from '../../shared/models/product.model';
import { StorageService } from '../../core/services/storage.service';
import { AuthService } from '../../core/auth/auth.service';

interface OrderCartItem {
  product: Product;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class OrderStore {
  private readonly storage = inject(StorageService);
  private readonly auth = inject(AuthService);
  private readonly ordersState = signal<Order[]>(this.restoreOrders());
  readonly orders = this.ordersState.asReadonly();
  readonly orderCount = computed(() => this.orders().length);

  constructor() {
    effect(() => {
      this.storage.set('shopsphere-orders', JSON.stringify(this.ordersState()));
    });
  }

  createOrder(items: OrderCartItem[], shippingAddress: Order['shippingAddress'], paymentMethod: string): Order {
    const order: Order = {
      id: `order-${Date.now()}`,
      customerId: this.auth.currentUser()?.id ?? 'guest',
      items: items.map((item) => ({
        productId: item.product.id,
        productName: item.product.name,
        imageUrl: item.product.imageUrl,
        quantity: item.quantity,
        unitPrice: item.product.price,
      })),
      total: items.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
      status: 'pending',
      createdAt: new Date().toISOString(),
      shippingAddress,
      paymentMethod,
    };

    this.ordersState.update((orders) => [order, ...orders]);
    return order;
  }

  updateStatus(orderId: string, status: Order['status']): void {
    this.ordersState.update((orders) => orders.map((order) => (order.id === orderId ? { ...order, status } : order)));
  }

  getOrderById(orderId: string): Order | undefined {
    return this.orders().find((order) => order.id === orderId);
  }

  private restoreOrders(): Order[] {
    const raw = this.storage.get('shopsphere-orders');
    if (!raw) {
      return [];
    }

    try {
      return JSON.parse(raw) as Order[];
    } catch {
      return [];
    }
  }
}
