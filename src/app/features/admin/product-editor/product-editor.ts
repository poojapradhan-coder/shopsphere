import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductStore } from '../../../state/product/product.store';
import { Product } from '../../../shared/models/product.model';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  selector: 'app-product-editor',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './product-editor.html',
  styleUrl: './product-editor.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductEditorComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly productStore = inject(ProductStore);
  private readonly auth = inject(AuthService);
  private readonly formBuilder = inject(FormBuilder);

  protected readonly productId = this.route.snapshot.paramMap.get('id');
  protected readonly existingProduct = this.productId ? this.productStore.getProductById(this.productId) : undefined;
  protected readonly isEditMode = signal(!!this.productId);
  protected readonly errorMessage = signal('');

  protected readonly form = this.formBuilder.nonNullable.group({
    name: [this.existingProduct?.name ?? '', Validators.required],
    description: [this.existingProduct?.description ?? '', Validators.required],
    category: [this.existingProduct?.category ?? '', Validators.required],
    price: [this.existingProduct?.price ?? 0, [Validators.required, Validators.min(1)]],
    stock: [this.existingProduct?.stock ?? 1, [Validators.required, Validators.min(0)]],
    imageUrl: [this.existingProduct?.imageUrl ?? '', Validators.required],
  });

  protected readonly sellerName = computed(() => this.auth.currentUser()?.name ?? 'Seller');

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.errorMessage.set('Please fill in all required fields.');
      return;
    }

    const values = this.form.getRawValue();
    const product: Product = {
      id: this.productId ?? `product-${Date.now()}`,
      slug: this.existingProduct?.slug ?? values.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
      name: values.name,
      description: values.description,
      category: values.category,
      price: values.price,
      rating: this.existingProduct?.rating ?? 4.5,
      reviewCount: this.existingProduct?.reviewCount ?? 0,
      imageUrl: values.imageUrl,
      stock: values.stock,
      sellerId: this.auth.currentUser()?.role === 'seller' ? this.auth.currentUser()!.id : 'seller-01',
    };

    if (this.isEditMode()) {
      this.productStore.update(product);
    } else {
      this.productStore.add(product);
    }

    this.router.navigate(['/admin/inventory']);
  }
}
