import { beforeEach, describe, expect, it, vi } from 'vitest';

const mockDeps = {
  data: {} as Record<string, string>,
  get(key: string) { return mockDeps.data[key]; },
  set(key: string, value: string) { mockDeps.data[key] = value; },
  currentUser() { return { id: 'admin', role: 'admin' }; },
} as any;

vi.mock('@angular/core', async () => {
  const actual = await vi.importActual('@angular/core');
  return { ...actual, inject: () => mockDeps } as any;
});

import { AdminOrdersComponent } from '../orders/admin-orders';
import { OrderStore } from '../../../state/order/order.store';

describe('AdminOrdersComponent', () => {
  it('exposes orders and allows status update', () => {
    const orders = new OrderStore();
    const comp = new AdminOrdersComponent();

    const created = orders.createOrder([{ product: { id: 'p1', name: 'P', imageUrl: '', price: 1, stock: 10 }, quantity: 1 }], { line1: 'x', city: 'y', postalCode: 'z', country: 'US' }, 'card');

    // access protected signal value
    const list = (comp as any).orders as any;
    expect(list().length).toBeGreaterThanOrEqual(1);

    // simulate change event
    const event = { target: { value: 'delivered' } } as unknown as Event;
    (comp as any).updateStatus(created.id, event);

    const updated = orders.getOrderById(created.id);
    expect(updated?.status).toBe('delivered');
  });
});
