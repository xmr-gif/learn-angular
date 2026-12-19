<p align="center">
  <img src="../assets/angular-logo.svg" alt="Angular Logo" width="64" />
</p>

<h1 align="center">4. L'injection de dépendances (Dependency Injection)</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-20-DD0031?style=flat-square&logo=angular&logoColor=white" alt="Angular 20" />
  <img src="https://img.shields.io/badge/Concept-Dependency%20Injection-4F46E5?style=flat-square" alt="Dependency Injection" />
</p>

---

> **En une phrase :** L'injection de dépendances permet aux composants et aux services de demander à Angular les dépendances dont ils ont besoin, au lieu de les instancier manuellement avec `new`.

---

## Le concept en bref

- **Principe :** Angular crée, gère et partage automatiquement les instances de services via son système d'injecteurs.
- **Pourquoi l'utiliser :** Garder les composants concentrés sur l'interface, partager un état commun et faciliter les tests unitaires.
- **Outils clés :** `@Injectable({ providedIn: 'root' })`, `inject(MonService)` et `providers: [...]`.
- **`@Service` vs `@Injectable` :** Contrairement à Spring Boot, **Angular ne possède pas de décorateur `@Service()`**. Tous les services utilisent `@Injectable()`.
  - Avec `{ providedIn: 'root' }`, Angular crée un singleton partagé dans toute l'application.
  - Sans `providedIn`, il faut enregistrer le service manuellement dans `providers: [...]` (sur un composant ou dans `app.config.ts`).

---

## Cas pratique dans ce projet

**Scénario :** **Studio Desk Catalog** — une boutique avec recherche, filtres par catégorie, compteur d'articles et total du panier en temps réel.

<p align="center">
  <img src="../assets/di-architecture.svg" alt="Schéma d'injection de dépendances du projet Studio Desk Catalog" width="760" />
</p>

| Fichier | Rôle |
| :--- | :--- |
| [`src/app/services/catalog.service.ts`](src/app/services/catalog.service.ts) | Fournit la liste des produits et les catégories disponibles. |
| [`src/app/services/cart.service.ts`](src/app/services/cart.service.ts) | Gère le panier (`cartItems`), le nombre d'articles (`totalItems`) et le total (`totalPrice`) avec des signaux. |
| [`src/app/components/catalog/catalog.ts`](src/app/components/catalog/catalog.ts) | Injecte `CatalogService` et `CartService` via `inject(...)`. |

### Ce qui a été réalisé

- Création de `CartService` (`@Injectable({ providedIn: 'root' })`) avec `totalItems`, `totalPrice`, `itemIds`, `addProduct`, `removeProduct` et `toggleProduct`.
- Injection de `CartService` dans `Catalog` pour gérer les clics sur *Add to Cart* et calculer le total en direct.

---

## Documentation officielle

- [Angular Docs — Dependency Injection](https://angular.dev/guide/di)
- [Angular Docs — Creating an Injectable Service](https://angular.dev/guide/di/creating-injectable-service)

---

## Lancer le projet

```bash
npm install
ng serve
```

Puis ouvrir `http://localhost:4200/`.
