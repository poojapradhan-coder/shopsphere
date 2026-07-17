import { Injectable } from '@angular/core';
import { combineLatest, Observable, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, switchMap } from 'rxjs/operators';
import { Product } from '../../shared/models/product.model';
import { MOCK_PRODUCTS } from '../../shared/data/mock-products';

@Injectable({ providedIn: 'root' })
export class CatalogService {
  getProducts(): Observable<Product[]> {
    return of(MOCK_PRODUCTS);
  }

  getProductBySlug(slug: string): Observable<Product | undefined> {
    return of(MOCK_PRODUCTS.find((product) => product.slug === slug));
  }

  searchProducts(query$: Observable<string>, category$: Observable<string>): Observable<Product[]> {
    return combineLatest([query$.pipe(debounceTime(250), distinctUntilChanged()), category$]).pipe(
      switchMap(([query, category]) => this.getProducts().pipe(map((products) => {
        const normalized = query.trim().toLowerCase();
        return products.filter((product) => {
          const matchesQuery = !normalized || `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(normalized);
          return matchesQuery && (category === 'All' || product.category === category);
        });
      }))),
    );
  }
}
