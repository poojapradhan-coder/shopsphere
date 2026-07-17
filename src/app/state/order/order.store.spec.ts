import { beforeEach, describe, expect, it, vi } from 'vitest';
const mockDeps = {
  data: {} as Record<string, string>,
  get(key: string) { return mockDeps.data[key]; },
  set(key: string, value: string) { mockDeps.data[key] = value; },
  currentUser() { return { id: 'test-user', role: 'admin' }; },
} as any;

vi.mock('@angular/core', () => {
  const makeSignal = (init: any) => {
    let v = init;
    const s: any = () => v;
    s.update = (fn: any) => { v = fn(v); };
    s.set = (x: any) => { v = x; };
    s.asReadonly = () => s;
    return s;
  };
  const computed = (fn: any) => () => fn();
  const effect = (_fn: any) => { /* noop */ };
  const inject = () => mockDeps;
  const Injectable = (_opts?: any) => (cls: any) => cls;
  return { computed, effect, inject, Injectable, signal: makeSignal } as any;
});

// Mock StorageService and AuthService to avoid Angular platform imports
vi.mock('../../core/services/storage.service', () => {
  return { StorageService: class { get(_: string) { return null; } set(_: string, __: string) {} } };
});
vi.mock('../../core/auth/auth.service', () => {
  return { AuthService: class { currentUser() { return { id: 'test-user', role: 'admin' }; } } };
});

import { OrderStore } from './order.store';
import { MOCK_PRODUCTS } from '../../shared/data/mock-products';

describe('OrderStore', () => {
  let orders: OrderStore;
  beforeEach(() => {
    orders = new OrderStore();
  });

  it('creates an order from items and records it', () => {
    const items = [{ product: MOCK_PRODUCTS[0], quantity: 1 }];
    const created = orders.createOrder(items, {
      line1: '123 Test St', city: 'Testville', postalCode: '12345', country: 'US'
    }, 'card');

    expect(created).toHaveProperty('id');
    expect(orders.orderCount()).toBeGreaterThanOrEqual(1);
  });

  it('updates order status', () => {
    const items = [{ product: MOCK_PRODUCTS[1], quantity: 2 }];
    const order = orders.createOrder(items, { line1: '1', city: 'C', postalCode: '0', country: 'US' }, 'paypal');

    orders.updateStatus(order.id, 'shipped');
    const found = orders.getOrderById(order.id);
    expect(found?.status).toBe('shipped');
  });
});
