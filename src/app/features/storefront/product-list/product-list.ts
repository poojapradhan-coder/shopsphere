import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../../shared/models/product.model';
import { CatalogService } from '../../../core/services/catalog.service';

@Component({
  selector: 'app-product-list',
  imports: [CurrencyPipe, RouterLink],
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
  protected readonly filteredProducts = computed(() => {
    const query = this.searchTerm().trim().toLowerCase();
    const category = this.selectedCategory();
    return this.products().filter((product) => {
      const matchesSearch = !query || `${product.name} ${product.description} ${product.category}`.toLowerCase().includes(query);
      return matchesSearch && (category === 'All' || product.category === category);
    });
  });

  constructor() {
    this.catalog.getProducts().subscribe((products) => this.products.set(products));
    this.route.queryParamMap.subscribe((params) => {
      this.searchTerm.set(params.get('q') ?? '');
      this.selectedCategory.set(params.get('category') ?? 'All');
    });
  }

  protected setCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  protected updateSearch(event: Event): void {
    this.searchTerm.set((event.target as HTMLInputElement).value);
  }
}
