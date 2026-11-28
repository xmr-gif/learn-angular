import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

/**
 * CatalogService provides the product list for the CatalogComponent.
 *
 * PRACTICE TASK:
 * 1. Create a new service (for example: `DiscountService` or `LoggerService`)
 *    with `ng generate service services/discount`.
 * 2. Inject your new service into THIS `CatalogService` using either:
 *    - `private discountService = inject(DiscountService);`
 *    - OR `constructor(private discountService: DiscountService) {}`
 * 3. Use it inside `getProducts()` (e.g., apply a discount or log when products are loaded).
 *
 * NOTE ON @Injectable vs @Service:
 * Angular does NOT have a `@Service()` annotation/decorator (unlike Spring Boot).
 * In Angular, services use `@Injectable()`.
 * - `@Injectable({ providedIn: 'root' })` registers a single shared instance app-wide.
 * - `@Injectable()` without `providedIn` requires registering the service in a
 *   component's `providers: [...]` array or `app.config.ts`.
 */
@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  // TODO: Inject your custom service here!
  // Example: private readonly discountService = inject(DiscountService);

  private readonly products: Product[] = [
    {
      id: 1,
      name: 'Studio ANC Headphones',
      category: 'Audio',
      price: 249,
      originalPrice: 299,
      rating: 4.9,
      reviewsCount: 312,
      description: 'Warm reference-grade wireless audio with adaptive noise cancellation and 40h battery.',
      badge: 'Bestseller',
      inStock: true,
      accentColor: '#6366f1',
      icon: 'headphones',
    },
    {
      id: 2,
      name: 'Halo Minimalist Desk Lamp',
      category: 'Lighting',
      price: 129,
      rating: 4.8,
      reviewsCount: 184,
      description: 'Stepless color temperature bar with asymmetric optics that eliminate screen glare.',
      badge: 'New',
      inStock: true,
      accentColor: '#f59e0b',
      icon: 'lamp',
    },
    {
      id: 3,
      name: 'Tactile 75% Mechanical Keyboard',
      category: 'Workspace',
      price: 179,
      originalPrice: 209,
      rating: 4.9,
      reviewsCount: 428,
      description: 'Gasket-mounted CNC aluminum frame with hot-swappable tactile switches and PBT keycaps.',
      badge: 'Bestseller',
      inStock: true,
      accentColor: '#0ea5e9',
      icon: 'keyboard',
    },
    {
      id: 4,
      name: 'Monolith Aluminum USB-C Hub',
      category: 'Accessories',
      price: 89,
      rating: 4.7,
      reviewsCount: 96,
      description: '8-in-1 Thunderbolt-ready dock with 100W pass-through charging and 4K60 HDMI output.',
      inStock: true,
      accentColor: '#10b981',
      icon: 'hub',
    },
    {
      id: 5,
      name: 'Arc Ergonomic Laptop Stand',
      category: 'Workspace',
      price: 74,
      rating: 4.6,
      reviewsCount: 143,
      description: 'Precision-milled anodized riser that elevates your display to eye level.',
      inStock: true,
      accentColor: '#8b5cf6',
      icon: 'stand',
    },
    {
      id: 6,
      name: 'Wool & Cork Acoustic Desk Mat',
      category: 'Accessories',
      price: 54,
      rating: 4.8,
      reviewsCount: 215,
      description: 'Natural merino felt top with grippy Portuguese cork base for a calm, warm desk surface.',
      badge: 'Limited',
      inStock: false,
      accentColor: '#ec4899',
      icon: 'mat',
    },
  ];

  getProducts(): Product[] {
    // TODO: Use your injected service here!
    return this.products;
  }

  getCategories(): string[] {
    const categories = new Set(this.products.map((p) => p.category));
    return ['All', ...categories];
  }
}
