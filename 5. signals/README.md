# 5. Angular Signals — `signal()` vs `model()`

This project practices Angular Signals using a minimal two-field form in [`src/app/form/form.ts`](src/app/form/form.ts) and [`src/app/form/form.html`](src/app/form/form.html).

The form intentionally uses **two different signal approaches** for its two fields:

- `email` uses **`signal('')`**
- `name` uses **`model('')`**

---

## 1. `signal()` — Local Component State (`email`)

`signal()` creates a standard writable signal (`WritableSignal<T>`) that lives **inside** the component. Parent components cannot bind to it directly.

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

### Parent Usage (`app.html`)
```html
<!-- Parent cannot bind to `email` directly -->
<app-form />
```

---

## 2. `model()` — Two-Way Bindable Signal (`name`)

`model()` creates a `ModelSignal<T>`, which is a writable signal **plus** an automatic input/output pair. Inside the component it behaves like `signal()`, while outside the component a parent can two-way bind to it with `[(name)]`.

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
<input type="text" placeholder="Name" [(ngModel)]="name" />
<p>{{ name() }}</p>
```

### Parent Usage (`app.html`)
```html
<!-- Parent can two-way bind a signal to `name` -->
<app-form [(name)]="parentName" />
```

Where `parentName = signal('')` in `App`: updating `name` inside `Form` updates `parentName` in `App`, and updating `parentName` in `App` updates `name` inside `Form`.

---

## Side-by-Side Syntax & Behavior Comparison

| Feature | `signal('')` (`email`) | `model('')` (`name`) |
| :--- | :--- | :--- |
| **Import** | `import { signal } from '@angular/core';` | `import { model } from '@angular/core';` |
| **Return type** | `WritableSignal<string>` | `ModelSignal<string>` |
| **Read value in TS / HTML** | `this.email()` / `{{ email() }}` | `this.name()` / `{{ name() }}` |
| **Set / update value** | `this.email.set('...')` / `.update(...)` | `this.name.set('...')` / `.update(...)` |
| **Bind with `[(ngModel)]`** | `[(ngModel)]="email"` | `[(ngModel)]="name"` |
| **Exposed to parent?** | No (private/local to component) | Yes — via `[name]="..."`, `(nameChange)="..."`, or `[(name)]="..."` |
| **When to use** | State owned only by this component | State that a parent component also needs to read or control |

---

## Official Documentation & Resources

- [Angular Signals Guide](https://angular.dev/guide/signals) — Core concepts: writable signals, `computed()`, and `effect()`.
- [Model Inputs (`model()`)](https://angular.dev/guide/components/inputs#model-inputs) — Two-way binding between parent and child components.
- [`signal()` API Reference](https://angular.dev/api/core/signal) — Creating and updating `WritableSignal`.
- [`model()` API Reference](https://angular.dev/api/core/model) — Creating and typing `ModelSignal`.
- [Template-Driven Forms (`NgModel`)](https://angular.dev/guide/forms/template-driven-forms) — Using `[(ngModel)]` with form inputs.

---

## Development Server

```bash
npm install
ng serve
```

Then open `http://localhost:4200/`.
