<p align="center">
  <img src="../assets/angular-logo.svg" alt="Angular Logo" width="64" />
</p>

<h1 align="center">7. API Project : <code>HttpClient</code> et Intercepteurs</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-20-DD0031?style=flat-square&logo=angular&logoColor=white" alt="Angular 20" />
  <img src="https://img.shields.io/badge/Concept-HttpClient%20%26%20Interceptors-8514F5?style=flat-square" alt="HttpClient and Interceptors" />
</p>

---

> **En une phrase :** Une architecture Angular modulaire pour consommer une API REST avec `HttpClient`, centraliser les appels dans un service dédié et chaîner des intercepteurs fonctionnels (`HttpInterceptorFn`).

---

## Architecture du projet

<p align="center">
  <img src="../assets/http-interceptors-flow.svg" alt="Flux HttpClient et chaîne des intercepteurs Angular" width="760" />
</p>

```text
src/
├── environments/
│   └── environment.ts                         # URL de base de l'API
└── app/
    ├── app.config.ts                          # provideHttpClient(withInterceptors([...]))
    ├── core/
    │   ├── interceptors/
    │   │   ├── auth.interceptor.ts            # Ajoute le header Authorization Bearer
    │   │   ├── logging.interceptor.ts         # Mesure et affiche la durée des requêtes
    │   │   └── error.interceptor.ts           # Retry automatique et gestion centralisée des erreurs
    │   └── services/
    │       └── api.service.ts                 # Wrapper typé autour de HttpClient
    └── features/
        └── posts/
            ├── models/post.model.ts           # Interfaces TypeScript (Post, CreatePostDto)
            ├── services/posts.service.ts      # Appels métier pour les articles
            └── components/posts-explorer/     # Interface pour tester GET, POST, DELETE et 404
```

---

## Ce qui a été mis en place

1. **Configuration globale (`app.config.ts`) :** enregistrement de `provideHttpClient(withInterceptors([authInterceptor, loggingInterceptor, errorInterceptor]))`.
2. **Wrapper `ApiService` (`core/services/api.service.ts`) :** centralise `apiBaseUrl` (depuis `environment.ts`), expose des méthodes typées (`get<T>`, `post<T>`, `put<T>`, `patch<T>`, `delete<T>`) et construit proprement les `HttpParams`.
3. **Trois intercepteurs fonctionnels (`core/interceptors/`) :**
   - `authInterceptor` : clone la requête immuable (`req.clone(...)`) pour injecter un token `Bearer`.
   - `loggingInterceptor` : calcule le temps de réponse en millisecondes et l'affiche dans la console.
   - `errorInterceptor` : réessaie une fois en cas d'échec (`retry({ count: 1, delay: 300 })`) et normalise les erreurs HTTP.
4. **Module métier `posts` (`features/posts/`) :** `PostsService` consomme l'API et `PostsExplorer` fournit une interface interactive pour filtrer par utilisateur, créer un article (`POST`), supprimer (`DELETE`) et simuler une erreur `404`.

---

## APIs gratuites pour s'entraîner

| API | URL | Cas d'usage idéal |
| :--- | :--- | :--- |
| **JSONPlaceholder** *(configurée par défaut)* | `https://jsonplaceholder.typicode.com` | `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, filtres (`?userId=1`) et tests `404` sans inscription. |
| **DummyJSON** | `https://dummyjson.com` | Pratiquer l'authentification JWT (`/auth/login`, `/auth/me`, `/auth/refresh`) et la pagination. |
| **ReqRes** | `https://reqres.in` | Tester les écrans de connexion et les délais réseau simulés (`?delay=2`). |
| **FakeStoreAPI** | `https://fakestoreapi.com` | Données e-commerce (`/products`, `/carts`) pour combiner API et panier. |

---

## Documentation officielle

- [Angular Docs : Understanding HTTP client](https://angular.dev/guide/http)
- [Angular Docs : Intercepting requests and responses](https://angular.dev/guide/http/interceptors)

---

## Lancer le projet

```bash
npm install
ng serve
```

Puis ouvrir `http://localhost:4200/` et inspecter les onglets **Console** et **Network** des DevTools.
