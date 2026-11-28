import { CurrencyPipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe],
  templateUrl: './product-card.html',
  styleUrl: './product-card.css',
})
export class ProductCard {
  readonly product = input.required<Product>();
  readonly addedIds = input<Set<number>>(new Set());
  readonly addToCart = output<Product>();

  protected readonly isAdded = computed(() => this.addedIds().has(this.product().id));

  protected readonly discountPercent = computed(() => {
    const p = this.product();
    if (!p.originalPrice || p.originalPrice <= p.price) return null;
    return Math.round(((p.originalPrice - p.price) / p.originalPrice) * 100);
  });

  protected onAdd(): void {
    if (!this.product().inStock) return;
    this.addToCart.emit(this.product());
  }
}
