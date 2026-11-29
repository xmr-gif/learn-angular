# 4. L'injection de dépendances (Dependency Injection)

> **En une phrase :** L'injection de dépendances permet aux composants et services de demander à Angular les dépendances dont ils ont besoin au lieu de les instancier avec `new`.

## 📖 Documentation officielle
- [Angular Docs — Dependency Injection](https://angular.dev/guide/di)
- [Angular Docs — Creating an Injectable Service](https://angular.dev/guide/di/creating-injectable-service)

---

## 💡 Le concept (en bref)
- **Principe :** Angular crée, gère et partage automatiquement les instances de services.
- **Pourquoi :** Garder les composants concentrés sur l'interface, partager un état commun et faciliter les tests.
- **API clés :** `@Injectable({ providedIn: 'root' })`, `inject(MonService)` et `providers: [...]`.
- **`@Service` vs `@Injectable` :** Il n'existe **pas** de décorateur `@Service()` en Angular (contrairement à Spring Boot). Tous les services utilisent `@Injectable()`. Avec `{ providedIn: 'root' }`, Angular crée un singleton partagé dans toute l'application ; sans `providedIn`, il faut déclarer le service dans `providers`.

---

## 🛠️ Cas pratique dans ce projet
- **Scénario :** **Studio Desk Catalog** — une boutique avec recherche, filtres par catégorie, compteur d'articles et total du panier en temps réel.
- **Fichiers principaux :**
  - `src/app/services/catalog.service.ts` — fournit la liste des produits et les catégories.
  - `src/app/services/cart.service.ts` — gère le panier (`cartItems`), le nombre total d'articles (`totalItems`) et la somme (`totalPrice`) avec des signaux.
  - `src/app/components/catalog/catalog.ts` — injecte `CatalogService` et `CartService` via `inject(...)`.

---

## ✅ Ce qui a été fait
- [x] Création de `CartService` (`@Injectable({ providedIn: 'root' })`) avec `totalItems`, `totalPrice`, `itemIds`, `addProduct`, `removeProduct` et `toggleProduct`.
- [x] Injection de `CartService` dans `Catalog` pour gérer les clics sur *Add to Cart* et calculer le total.

---

## 🚀 Lancer le projet
```bash
npm install
ng serve
```
