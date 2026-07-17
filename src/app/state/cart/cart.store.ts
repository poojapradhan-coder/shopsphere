import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Product } from '../../shared/models/product.model';
import { StorageService } from '../../core/services/storage.service';

export interface CartItem { product: Product; quantity: number; }

@Injectable({ providedIn: 'root' })
export class CartStore {
  private readonly storage = inject(StorageService);
  private readonly itemsState = signal<CartItem[]>(this.restore());
  readonly items = this.itemsState.asReadonly();
  readonly itemCount = computed(() => this.items().reduce((total, item) => total + item.quantity, 0));
  readonly subtotal = computed(() => this.items().reduce((total, item) => total + item.product.price * item.quantity, 0));
  readonly tax = computed(() => this.subtotal() * 0.08);
  readonly total = computed(() => this.subtotal() + this.tax());

  constructor() {
    effect(() => this.storage.set('shopsphere-cart', JSON.stringify(this.itemsState())));
  }

  add(product: Product, quantity = 1): void {
    this.itemsState.update((items) => {
      const existing = items.find((item) => item.product.id === product.id);
      if (existing) return items.map((item) => item.product.id === product.id ? { ...item, quantity: Math.min(product.stock, item.quantity + quantity) } : item);
      return [...items, { product, quantity: Math.min(product.stock, quantity) }];
    });
  }

  setQuantity(productId: string, quantity: number): void {
    this.itemsState.update((items) => items.map((item) => item.product.id === productId ? { ...item, quantity: Math.max(1, Math.min(item.product.stock, quantity)) } : item));
  }

  remove(productId: string): void { this.itemsState.update((items) => items.filter((item) => item.product.id !== productId)); }
  clear(): void { this.itemsState.set([]); }

  private restore(): CartItem[] {
    const raw = this.storage.get('shopsphere-cart');
    if (!raw) return [];
    try { return JSON.parse(raw) as CartItem[]; } catch { return []; }
  }
}
