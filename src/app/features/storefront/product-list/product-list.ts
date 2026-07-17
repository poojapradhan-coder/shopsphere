import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, NgOptimizedImage } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { VirtualListComponent } from '../../../shared/components/virtual-list/virtual-list';
import { BehaviorSubject, Subject } from 'rxjs';
import { Product } from '../../../shared/models/product.model';
import { CatalogService } from '../../../core/services/catalog.service';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, RouterLink, VirtualListComponent, NgOptimizedImage],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductListComponent {
  private readonly catalog = inject(CatalogService);
  private readonly route = inject(ActivatedRoute);
  protected readonly products = signal<Product[]>([]);
  protected readonly searchTerm = signal('');
  protected readonly selectedCategory = signal('All');
  protected readonly categories = computed(() => ['All', ...new Set(this.products().map((product) => product.category))]);
  protected readonly filteredProducts = signal<Product[]>([]);
  private readonly searchInput$ = new Subject<string>();
  private readonly categoryInput$ = new BehaviorSubject('All');

  constructor() {
    this.catalog.getProducts().subscribe((products) => this.products.set(products));
    this.catalog.searchProducts(this.searchInput$, this.categoryInput$).subscribe((products) => this.filteredProducts.set(products));
    this.route.queryParamMap.subscribe((params) => {
      this.searchTerm.set(params.get('q') ?? '');
      this.selectedCategory.set(params.get('category') ?? 'All');
      this.searchInput$.next(params.get('q') ?? '');
      this.categoryInput$.next(params.get('category') ?? 'All');
    });
  }

  protected setCategory(category: string): void {
    this.selectedCategory.set(category);
    this.categoryInput$.next(category);
    this.searchInput$.next(this.searchTerm());
  }

  protected updateSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
    this.searchInput$.next(value);
  }
}
