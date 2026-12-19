<p align="center">
  <img src="../assets/angular-logo.svg" alt="Angular Logo" width="64" />
</p>

<h1 align="center">5. Angular Signals : <code>signal()</code> vs <code>model()</code></h1>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-20-DD0031?style=flat-square&logo=angular&logoColor=white" alt="Angular 20" />
  <img src="https://img.shields.io/badge/Concept-Signals%20%26%20Model-8514F5?style=flat-square" alt="Signals" />
</p>

---

Ce projet met en pratique les **Signals Angular** à travers un formulaire minimal à deux champs dans [`src/app/form/form.ts`](src/app/form/form.ts) et [`src/app/form/form.html`](src/app/form/form.html).

Les deux champs utilisent volontairement **deux approches différentes** :

- `email` utilise **`signal('')`**
- `name` utilise **`model('')`**

<p align="center">
  <img src="../assets/signals-vs-model.svg" alt="Comparaison visuelle entre signal() et model() dans Form" width="760" />
</p>

---

## 1. `signal()` : état local au composant (`email`)

`signal()` crée un signal modifiable (`WritableSignal<T>`) **strictement interne** au composant. Un composant parent ne peut pas s'y lier directement.

### TypeScript (`form.ts`)
```ts
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

export class Form {
  email = signal('');
}
```

### Template (`form.html`)
```html
<input type="text" placeholder="Email" [(ngModel)]="email" />
<p>{{ email() }}</p>
```

### Utilisation dans le parent (`app.html`)
```html
<!-- Le parent ne peut pas lier directement `email` -->
<app-form />
```

---

## 2. `model()` : signal avec liaison bidirectionnelle (`name`)

`model()` crée un `ModelSignal<T>`, c'est-à-dire un signal modifiable **qui génère automatiquement une paire `@Input()` / `@Output()`**. À l'intérieur du composant, il s'utilise comme un `signal()` ; à l'extérieur, le parent peut utiliser le *two-way binding* via `[(name)]`.

### TypeScript (`form.ts`)
```ts
import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

export class Form {
  name = model('');
}
```

### Template (`form.html`)
```html
<input type="text" placeholder="Name" />
<p>{{ name() }}</p>
```

> **Note :** Il est tout à fait possible d'ajouter `[(ngModel)]="name"` sur cet `<input>` (comme pour `email`) afin de lier directement la saisie utilisateur au `ModelSignal`.

### Utilisation dans le parent (`app.html`)
```html
<main>
  <app-form [(name)]="" />
</main>
```

Dans le parent `App`, `[(name)]` illustre le *two-way binding* exposé par `model()` (en liant par exemple une propriété ou un signal du parent : `[(name)]="parentName"`). Toute modification de `name` dans `Form` met alors à jour `parentName` dans `App`, et inversement.

---

## Comparaison syntaxique et comportementale

| Critère | `signal('')` (`email`) | `model('')` (`name`) |
| :--- | :--- | :--- |
| **Import** | `import { signal } from '@angular/core';` | `import { model } from '@angular/core';` |
| **Type retourné** | `WritableSignal<string>` | `ModelSignal<string>` |
| **Lecture (TS / HTML)** | `this.email()` / `{{ email() }}` | `this.name()` / `{{ name() }}` |
| **Écriture / mise à jour** | `this.email.set('...')` / `.update(...)` | `this.name.set('...')` / `.update(...)` |
| **Liaison `[(ngModel)]`** | `[(ngModel)]="email"` | Possible aussi avec `[(ngModel)]="name"` |
| **Exposé au parent ?** | Non (état privé du composant) | Oui, via `[name]="..."`, `(nameChange)="..."` ou `[(name)]="..."` |
| **Cas d'usage** | État géré uniquement par le composant | État partagé et synchronisé avec un composant parent |

---

## Documentation officielle

- [Guide Angular Signals](https://angular.dev/guide/signals) : fonctionnement de `signal()`, `computed()` et `effect()`.
- [Model Inputs (`model()`)](https://angular.dev/guide/components/inputs#model-inputs) : liaison bidirectionnelle entre parent et enfant.
- [Référence API `signal()`](https://angular.dev/api/core/signal) : création et typage d'un `WritableSignal`.
- [Référence API `model()`](https://angular.dev/api/core/model) : création et typage d'un `ModelSignal`.
- [Template-Driven Forms (`NgModel`)](https://angular.dev/guide/forms/template-driven-forms) : utilisation de `[(ngModel)]` sur les champs de formulaire.

---

## Lancer le projet

```bash
npm install
ng serve
```

Puis ouvrir `http://localhost:4200/`.
