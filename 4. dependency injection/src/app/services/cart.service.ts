import { computed, Injectable, signal } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private readonly cartItems = signal<Product[]>([]);

  // computed
  totalItems = computed(() => this.cartItems().length);
  totalPrice = computed(() => this.cartItems().reduce((sum, item) => sum + item.price, 0));
  itemIds = computed(() => new Set(this.cartItems().map((item) => item.id)));

  addProduct(product: Product): void {
    this.cartItems.update(current => [...current, product]);
  }

  removeProduct(product: Product): void {
    this.cartItems.update(current => current.filter(item => item !== product));
  }

  toggleProduct(product: Product): void {
    if (this.itemIds().has(product.id)) {
      this.removeProduct(product);
    } else {
      this.addProduct(product);
    }
  }




}
