# 4. Dependency Injection (DI)

> **One-sentence summary:** Dependency Injection lets classes ask Angular for the services they need instead of creating them manually with `new`.

## 📖 Official Docs
- [Angular Docs — Dependency Injection](https://angular.dev/guide/di)
- [Angular Docs — Creating an Injectable Service](https://angular.dev/guide/di/creating-injectable-service)

---

## 💡 The Concept (Simple Explanation)
- **What it is:** A system where Angular creates and manages service instances and injects them into components or other services.
- **Why we use it:** Keeps components focused on UI, shares state across components, and makes code easy to test.
- **Key APIs:** `@Injectable({ providedIn: 'root' })`, `inject(MyService)`, and `providers: [...]`.
- **`@Service` vs `@Injectable`:** Angular has **no** `@Service()` decorator (unlike Spring Boot). All services use `@Injectable()`. Adding `{ providedIn: 'root' }` creates one shared singleton app-wide; omitting it requires registering the service in `app.config.ts` or a component's `providers` array.

---

## 🛠️ Use Case in This Project
- **Scenario:** **Studio Desk Catalog** — a product storefront with search, category filters, and a live shopping cart counter & total price.
- **How DI is applied:**
  - `src/app/services/catalog.service.ts` — provides the product list and categories (`@Injectable({ providedIn: 'root' })`).
  - `src/app/services/cart.service.ts` — manages cart items, total item count, and total price using signals (`@Injectable({ providedIn: 'root' })`).
  - `src/app/components/catalog/catalog.ts` — injects both `CatalogService` and `CartService` via `inject(...)` to render the grid and manage cart state.

---

## ✅ What I've Done
- [x] Created `CartService` in `src/app/services/cart.service.ts` with `@Injectable({ providedIn: 'root' })`.
- [x] Added signal-based state (`cartItems`) and computed values (`totalItems`, `totalPrice`, `itemIds`), plus `addProduct`, `removeProduct`, and `toggleProduct`.
- [x] Injected `CartService` into `Catalog` (`src/app/components/catalog/catalog.ts`) and replaced the component's local cart state with `cartService` signals and `toggleProduct`.

## 📝 What Has to Be Done
- [ ] Display `cartTotal()` in `src/app/components/catalog/catalog.html` inside `.cart-pill` using `CurrencyPipe`.
- [ ] Create a helper service (e.g., `DiscountService` or `LoggerService`) and inject it inside `CatalogService` (`src/app/services/catalog.service.ts`) to practice service-to-service DI.
- [ ] Experiment with removing `providedIn: 'root'` from a service to observe `NullInjectorError`, then register it via component-level `providers: [...]`.

---

## 🚀 Run Locally
```bash
npm install
ng serve
```
