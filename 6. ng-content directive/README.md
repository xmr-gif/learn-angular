<p align="center">
  <img src="../assets/angular-logo.svg" alt="Angular Logo" width="64" />
</p>

<h1 align="center">6. La directive <code>ng-content</code></h1>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-20-DD0031?style=flat-square&logo=angular&logoColor=white" alt="Angular 20" />
  <img src="https://img.shields.io/badge/Concept-Content%20Projection-8514F5?style=flat-square" alt="Content Projection" />
</p>

---

> **En une phrase :** `ng-content` est un emplacement réservé qui dit à Angular : « Insère ici le HTML ou les composants fournis par le composant parent. »

---

## 1. Quel problème résout `ng-content` ?

Imagine que tu crées un composant réutilisable [`Card`](src/app/components/card/card.ts) (`app-card`). Tu veux que chaque carte garde le même design, mais affiche un contenu différent.

Sans `ng-content`, tu devrais multiplier les `@Input()` pour le titre, la description, l'image et le bouton. Et si tu veux carrément placer un autre composant Angular comme [`ProfileBadge`](src/app/components/profile-badge/profile-badge.ts) (`app-profile-badge`) à l'intérieur de la carte ?

C'est exactement le rôle de la **projection de contenu** (*content projection*).

<p align="center">
  <img src="../assets/ng-content-projection.svg" alt="Projection de contenu entre App et Card" width="760" />
</p>

---

## 2. Syntaxe de base : projection à emplacement unique (*single-slot*)

Dans [`card.html`](src/app/components/card/card.html) (enfant) :

```html
<article class="card">
  <ng-content />
</article>
```

Dans [`app.html`](src/app/app.html) (parent) :

```html
<app-card>
  <app-profile-badge />
</app-card>
```

**DOM généré :**

```html
<app-card>
  <article class="card">
    <app-profile-badge>...</app-profile-badge>
  </article>
</app-card>
```

L'enfant contrôle la mise en page et le style, tandis que le parent contrôle le contenu affiché.

---

## 3. Projection multi-emplacements (*multi-slot*)

Tu peux définir plusieurs emplacements avec l'attribut `select` pour décider où chaque élément projeté doit apparaître.

### A. Projection par balise HTML (tag)

Enfant (`card.html`) :

```html
<article class="card">
  <header class="card-header">
    <ng-content select="h2" />
  </header>

  <div class="card-body">
    <ng-content select="app-profile-badge" />
  </div>

  <footer class="card-footer">
    <ng-content select="button" />
  </footer>
</article>
```

Parent (`app.html`) :

```html
<app-card>
  <button>Contact me</button>
  <app-profile-badge />
  <h2>Oussama</h2>
</app-card>
```

**DOM généré :**

```html
<app-card>
  <article class="card">
    <header class="card-header">
      <h2>Oussama</h2>
    </header>

    <div class="card-body">
      <app-profile-badge>...</app-profile-badge>
    </div>

    <footer class="card-footer">
      <button>Contact me</button>
    </footer>
  </article>
</app-card>
```

L'ordre dans le parent n'a aucune importance : c'est l'enfant qui décide où chaque élément s'affiche.

### B. Projection par attribut (plus flexible)

Cette approche est plus souple car elle ne dépend pas d'une balise HTML précise.

Enfant (`card.html`) :

```html
<article class="card">
  <header class="card-header">
    <ng-content select="[card-header]" />
  </header>

  <div class="card-body">
    <ng-content />
  </div>

  <footer class="card-footer">
    <ng-content select="[card-footer]" />
  </footer>
</article>
```

Parent (`app.html`) :

```html
<app-card>
  <h2 card-header>Developer Profile</h2>

  <app-profile-badge />

  <button card-footer>Contact me</button>
</app-card>
```

**DOM généré :**

```html
<app-card>
  <article class="card">
    <header class="card-header">
      <h2 card-header>Developer Profile</h2>
    </header>

    <div class="card-body">
      <app-profile-badge>...</app-profile-badge>
    </div>

    <footer class="card-footer">
      <button card-footer>Contact me</button>
    </footer>
  </article>
</app-card>
```

Angular repère les éléments qui portent l'attribut correspondant, quelle que soit leur balise. Tu n'as pas besoin de déclarer `card-header` ou `card-footer` comme `@Input()` ni comme directive.

---

## 4. Les sélecteurs importants

| Syntaxe | Ce qui est projeté |
| :--- | :--- |
| `select="h2"` | Tous les éléments `<h2>` |
| `select="[card-header]"` | Les éléments portant l'attribut `card-header` |
| `select=".header"` | Les éléments ayant la classe CSS `header` |
| `select="h2, h3"` | Les éléments `<h2>` et `<h3>` |
| `select="[header], [footer]"` | Les éléments ayant l'un ou l'autre attribut |
| `select="button[primary]"` | Les boutons ayant l'attribut `primary` |
| `select="button:not([primary])"` | Les boutons sans cet attribut |
| Sans `select` | Tout le reste du contenu non capturé par un autre `select` |

Angular prend en charge les sélecteurs d'élément, d'attribut, de classe et `:not()`.

---

## 5. Projeter des éléments depuis un tableau

Supposons un composant réutilisable `app-list`.

TypeScript du parent :

```ts
skills = ['Angular', 'Spring Boot', 'Docker'];
```

HTML de l'enfant (`list.html`) :

```html
<ul>
  <ng-content select="li" />
</ul>
```

HTML du parent (`app.html`) :

```html
<app-list>
  @for (skill of skills; track skill) {
    <li>{{ skill }}</li>
  }
</app-list>
```

**DOM généré :**

```html
<app-list>
  <ul>
    <li>Angular</li>
    <li>Spring Boot</li>
    <li>Docker</li>
  </ul>
</app-list>
```

**À retenir :** `ng-content` ne reçoit pas le tableau lui-même. C'est le parent qui boucle sur le tableau et projette les éléments générés. Si tu veux que l'enfant itère lui-même avec un modèle personnalisable, il faut utiliser `ng-template`, `TemplateRef` et `ngTemplateOutlet`.

---

## 6. `@Input()` vs `ng-content`

<p align="center">
  <img src="../assets/input-vs-ng-content.svg" alt="Comparaison entre @Input() et ng-content" width="760" />
</p>

- **`@Input()`** : transmet des **données** (chaînes, objets, tableaux, nombres).
- **`ng-content`** : transmet du **contenu** (HTML, composants et templates).

---

## 7. Pièges d'entretien à retenir

- `ng-content` ne crée pas de véritable élément dans le DOM final.
- Le contenu projeté reste dans le contexte du **parent**, même s'il s'affiche dans l'enfant.
- Tout contenu qui ne correspond à aucun `select` est ignoré s'il n'y a pas de `<ng-content />` par défaut.
- Les emplacements de projection sont résolus à la **compilation**, pas dynamiquement à l'exécution.
- Il ne faut pas placer `<ng-content>` à l'intérieur d'un `@if` ou d'un `@for` pour créer des emplacements dynamiques.
- Tu peux accéder aux composants projetés depuis l'enfant avec `@ContentChild()` / `@ContentChildren()` (ou leurs équivalents modernes basés sur les signals : `contentChild()` / `contentChildren()`).

---

## L'essentiel

- `@Input()` : passer des données.
- `ng-content` : passer de l'interface (UI).
- `ng-content select="..."` : organiser l'interface en plusieurs emplacements.
- `ngTemplateOutlet` : afficher des templates personnalisables dynamiquement.

Pense à `ng-content` comme l'équivalent Angular de `children` en React ou des `slots` en Vue.

---

## Cas pratique dans ce projet

Dans ce projet, [`Card`](src/app/components/card/card.ts) (`app-card`) et [`ProfileBadge`](src/app/components/profile-badge/profile-badge.ts) (`app-profile-badge`) sont volontairement affichés séparément dans [`app.html`](src/app/app.html).

Ton exercice :
1. Ajouter `<ng-content />` (ou les slots `select="[card-header]"`, `select="[card-footer]"`) dans [`card.html`](src/app/components/card/card.html).
2. Imbriquer `<app-profile-badge />` à l'intérieur de `<app-card>...</app-card>` dans [`app.html`](src/app/app.html).

---

## Documentation officielle

- [Angular Docs : Content projection with ng-content](https://angular.dev/guide/components/content-projection)
- [Angular Docs : Referencing component children with queries](https://angular.dev/guide/components/queries)

---

## Lancer le projet

```bash
npm install
ng serve
```

Puis ouvrir `http://localhost:4200/`.
