# Angular Dependency Injection Practice Guide

Welcome to the **Studio Desk Catalog** project! The UI (`Catalog` + `ProductCard`) is ready to run, and `CatalogService` is wired into `Catalog`.

---

## Task 1: Create a Service & Inject It into `CatalogService`

1. Generate a new service (for example, a `DiscountService` or `LoggerService`):
   ```bash
   ng generate service services/discount
   ```
2. Add a method to your new service, such as:
   ```ts
   applyDiscount(price: number, percent = 10): number {
     return Math.round(price * (1 - percent / 100));
   }
   ```
3. Open `src/app/services/catalog.service.ts` and inject your new service inside `CatalogService`:
   - **Modern Angular (`inject()`):**
     ```ts
     private readonly discountService = inject(DiscountService);
     ```
   - **Classic Constructor Injection:**
     ```ts
     constructor(private readonly discountService: DiscountService) {}
     ```
4. Use your injected service inside `CatalogService.getProducts()` (e.g., compute discounted prices or log when products are fetched).

---

## Task 2: `@Service` vs `@Injectable` in Angular

If you come from backend frameworks like Spring Boot (Java), you may look for `@Service()`.

- **Angular does NOT have a `@Service()` decorator.** Every Angular service uses `@Injectable()`.
- **What `@Injectable()` does:**
  1. Tells Angular's compiler to generate DI metadata so this class can **receive** other dependencies (for example, `CatalogService` receiving `DiscountService`).
  2. Allows this class itself to be **provided** and injected into components or other services.

### Comparing the two common ways to use `@Injectable()`

| Approach | How it works | When to use |
| --- | --- | --- |
| `@Injectable({ providedIn: 'root' })` | Registers a **single shared instance** (singleton) at the root injector. Tree-shakable if unused. | Default choice for almost all services (like `CatalogService`). |
| `@Injectable()` (without `providedIn`) | Angular knows the class can be injected, **but it is not registered anywhere yet**. You must add it to `providers: [...]` in `app.config.ts`, a route, or a `@Component({ providers: [...] })`. | When you want a **separate instance per component subtree** or want explicit control over where it's provided. |

### Try this experiment!
1. Remove `{ providedIn: 'root' }` from your new service so it only has `@Injectable()`.
2. Run the app (`ng serve`) — Angular will throw `NullInjectorError: No provider for ...!` because nobody registered it.
3. Fix it by either:
   - Adding `providers: [YourService]` to `Catalog` (`src/app/components/catalog/catalog.ts`), **or**
   - Restoring `@Injectable({ providedIn: 'root' })`.
