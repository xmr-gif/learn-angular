import { Component, computed, inject, signal } from '@angular/core';
import { Product } from '../../models/product.model';
import { CatalogService } from '../../services/catalog.service';
import { ProductCard } from '../product-card/product-card';
import {CartService} from '../../services/cart.service';
import {CurrencyPipe} from '@angular/common';

@Component({
  selector: 'app-catalog',
  imports: [ProductCard, CurrencyPipe],
  templateUrl: './catalog.html',
  styleUrl: './catalog.css',
})
export class Catalog {
  private readonly catalogService = inject(CatalogService);
  private readonly cartService = inject(CartService);

  protected readonly products = signal<Product[]>(this.catalogService.getProducts());
  protected readonly categories = signal<string[]>(this.catalogService.getCategories());

  protected readonly selectedCategory = signal<string>('All');
  protected readonly searchQuery = signal<string>('');
  protected readonly cartIds = this.cartService.itemIds;
  protected readonly cartCount = this.cartService.totalItems;
  protected readonly cartTotal = this.cartService.totalPrice;


  protected readonly filteredProducts = computed(() => {
    const category = this.selectedCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.products().filter((product) => {
      const matchesCategory = category === 'All' || product.category === category;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });
  });

  protected selectCategory(category: string): void {
    this.selectedCategory.set(category);
  }

  protected onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchQuery.set(input.value);
  }

  protected toggleCart(product: Product): void {
    this.cartService.toggleProduct(product);
  }

  protected resetFilters(): void {
    this.selectedCategory.set('All');
    this.searchQuery.set('');
  }
}
