import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { Product } from '../../../shared/models/product.model';
import { CatalogService } from '../../../core/services/catalog.service';

export const productResolver: ResolveFn<Product | undefined> = (route) => {
  const catalog = inject(CatalogService);
  return catalog.getProductBySlug(route.paramMap.get('slug') ?? '');
};
