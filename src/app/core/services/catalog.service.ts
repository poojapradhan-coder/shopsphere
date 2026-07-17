import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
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
}
