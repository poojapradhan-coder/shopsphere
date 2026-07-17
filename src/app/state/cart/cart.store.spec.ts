import { beforeEach, describe, expect, it, vi } from 'vitest';
const mockStorage = { data: {} as Record<string, string>, get(key: string) { return mockStorage.data[key]; }, set(key: string, value: string) { mockStorage.data[key] = value; } } as any;

// Provide a lightweight mock of the subset of @angular/core used by stores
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
  const effect = (_fn: any) => { /* no-op */ };
  const inject = () => mockStorage;
  const Injectable = (_opts?: any) => (cls: any) => cls;
  return { computed, effect, inject, Injectable, signal: makeSignal } as any;
});

// Mock StorageService to avoid importing @angular/common and platform code
vi.mock('../../core/services/storage.service', () => {
  return { StorageService: class { get(_: string) { return null; } set(_: string, __: string) {} } };
});

import { CartStore } from './cart.store';
import { MOCK_PRODUCTS } from '../../shared/data/mock-products';

describe('CartStore', () => {
  let cart: CartStore;
  beforeEach(() => {
    // instantiate directly; inject() is mocked to return `mockStorage`
    cart = new CartStore();
    cart.clear();
  });

  it('adds items and computes totals', () => {
    const product = MOCK_PRODUCTS[0];

    cart.add(product, 2);
    expect(cart.items().length).toBe(1);
    expect(cart.itemCount()).toBe(2);
    expect(cart.subtotal()).toBe(product.price * 2);

    cart.setQuantity(product.id, 1);
    expect(cart.itemCount()).toBe(1);

    cart.remove(product.id);
    expect(cart.items().length).toBe(0);
  });

  it('clamps quantity between 1 and stock', () => {
    const product = MOCK_PRODUCTS[1];

    cart.add(product, 9999);
    expect(cart.items()[0].quantity).toBeLessThanOrEqual(product.stock);

    cart.setQuantity(product.id, 0);
    expect(cart.items()[0].quantity).toBeGreaterThanOrEqual(1);
  });
});
