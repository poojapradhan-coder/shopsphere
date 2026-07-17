import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { Product } from '../../shared/models/product.model';
import { StorageService } from '../../core/services/storage.service';
import { MOCK_PRODUCTS } from '../../shared/data/mock-products';

@Injectable({ providedIn: 'root' })
export class ProductStore {
  private readonly storage = inject(StorageService);
  private readonly productsState = signal<Product[]>(this.restoreProducts());
  readonly products = this.productsState.asReadonly();
  readonly categories = computed(() => ['All', ...new Set(this.products().map((product) => product.category))]);

  constructor() {
    effect(() => {
      this.storage.set('shopsphere-products', JSON.stringify(this.productsState()));
    });
  }

  getProductBySlug(slug: string): Product | undefined {
    return this.products().find((product) => product.slug === slug);
  }

  getProductById(id: string): Product | undefined {
    return this.products().find((product) => product.id === id);
  }

  add(product: Product): void {
    const newProduct = {
      ...product,
      id: product.id || `product-${Date.now()}`,
      slug: product.slug || this.createSlug(product.name),
    };

    this.productsState.update((items) => [newProduct, ...items]);
  }

  update(product: Product): void {
    this.productsState.update((items) => items.map((item) => (item.id === product.id ? product : item)));
  }

  private restoreProducts(): Product[] {
    const raw = this.storage.get('shopsphere-products');
    if (!raw) {
      return MOCK_PRODUCTS;
    }

    try {
      return JSON.parse(raw) as Product[];
    } catch {
      return MOCK_PRODUCTS;
    }
  }

  private createSlug(value: string): string {
    return value.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
}
