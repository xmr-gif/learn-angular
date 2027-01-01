<p align="center">
  <img src="assets/angular-logo.svg" alt="Angular Logo" width="84" />
</p>

<h1 align="center">Learn Angular</h1>

<p align="center">
  A hands-on notebook of small Angular projects built to learn one core concept at a time.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-20-DD0031?style=flat-square&logo=angular&logoColor=white" alt="Angular 20" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Status-Learning%20in%20Progress-8514F5?style=flat-square" alt="Learning in Progress" />
</p>

---

> **« اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا، وَرِزْقًا طَيِّبًا، وَعَمَلًا مُتَقَبَّلًا »**  
> *"O Allah, I ask You for beneficial knowledge, goodly provision, and acceptable deeds."*

---

## About This Repository

Rather than reading documentation in the abstract, each folder here is a standalone Angular app focused on a single idea: built, broken, styled, and refined until the concept clicks. Every module includes short notes, official documentation links, and runnable code.

## Topics

| # | Module | Focus |
| :---: | :--- | :--- |
| 04 | [`4. dependency injection`](4.%20dependency%20injection/) | Services, `@Injectable()`, and `inject()` in a Studio Desk Catalog & Cart app. |
| 05 | [`5. signals`](5.%20signals/README.md) | Local state with `signal()` vs. two-way bindable `model()` in a minimal 2-field form. |
| 06 | [`6. ng-content directive`](6.%20ng-content%20directive/README.md) | Single-slot and multi-slot content projection with `Card` and `ProfileBadge`. |
| 07 | [`7. API Project`](7.%20API%20Project/README.md) | `HttpClient`, typed `ApiService`, and functional interceptors (`auth`, `logging`, `error`). |

## Running a Module Locally

Pick any module folder, install its dependencies, and start the Angular dev server:

```bash
cd "5. signals"
npm install
ng serve
```

Then open `http://localhost:4200/` in your browser.
