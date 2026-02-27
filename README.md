# SignalBoard

A lightweight task management dashboard built to showcase production-grade Angular 18 architecture patterns.

---

## Why This Project Exists

SignalBoard is deliberately scoped to be small enough to read in one sitting, yet structured exactly as a production Angular application would be. Every decision — from the state management approach to the folder layout — is intentional.

---

## Architecture Decisions

### Standalone Components (Angular 17+)

Every component in this project is standalone (`standalone: true`). There are **no NgModules** anywhere in the codebase.

**Why:** NgModules were Angular's original way of declaring component scope and DI boundaries. Starting in Angular 14 (stable in 15+), standalone components make that indirection unnecessary. The application bootstraps directly via `bootstrapApplication`, which is the idiomatic Angular 18 approach.

### Signals over RxJS for Local State

State is managed entirely through Angular Signals (`signal()`, `computed()`, `effect()`). RxJS is only permitted for HTTP streams (`HttpClient`), which is the only place Observables still offer meaningful value over Signals.

**Why:**
- Signals are synchronous and simpler to reason about than Observables for UI state
- `computed()` replaces `combineLatest` / `map` for derived state
- `effect()` replaces `tap` side-effects for persistence
- No subscription lifecycle to manage (no `takeUntilDestroyed`, no memory leaks)
- Angular's change detection is signal-aware, making `OnPush` implicit

### Signal Store Pattern (`tasks.store.ts`)

The store exposes:
- **Private writable signals** — internal mutation only
- **Public readonly signals** — consumed by components via `.asReadonly()`
- **Computed signals** — filtered views, aggregate stats
- **Mutation methods** — `addTask`, `toggleTask`, `removeTask`, `clearDone`
- **Persistence side-effect** — `effect()` syncs to `localStorage` automatically on every state change

This pattern is a lightweight alternative to NgRx/SignalStore that is fully sufficient for applications of this scale.

### Feature-Based Folder Structure

```
src/app/
├── core/           # App-wide singletons (services, interceptors, guards)
├── shared/         # Reusable UI primitives (Button, Card)
└── features/
    ├── dashboard/  # Dashboard feature slice
    └── tasks/      # Tasks feature slice
```

Each feature is self-contained:
```
features/tasks/
├── pages/          # Routable top-level components
├── components/     # Feature-specific dumb components
├── services/       # tasks.store.ts
├── models/         # TypeScript interfaces and types
└── tasks.routes.ts # Feature route config (lazy loaded)
```

**Why:** Co-locating by feature rather than by type (all-components / all-services) means each feature can be reasoned about, tested, and even moved in isolation.

### Lazy Loading

Every feature is loaded via dynamic `import()` in `app.routes.ts`:

```ts
{
  path: 'tasks',
  loadChildren: () =>
    import('./features/tasks/tasks.routes').then((m) => m.TASKS_ROUTES),
}
```

The Angular bundler splits these into separate JavaScript chunks, so users only download code for the pages they visit.

### Modern Template Syntax

All templates use Angular's new block syntax (v17+):

```html
@if (condition) { … }
@for (item of list; track item.id) { … }
@switch (value) { @case ('x') { … } @default { … } }
```

No `*ngIf`, `*ngFor`, or `NgIf` / `NgFor` imports anywhere.

---

## Folder Structure

```
angular18-experiment/
├── src/
│   ├── app/
│   │   ├── core/
│   │   │   ├── services/
│   │   │   │   └── storage.service.ts      # localStorage abstraction
│   │   │   ├── interceptors/               # (ready for HTTP interceptors)
│   │   │   └── guards/                     # (ready for auth guards)
│   │   ├── shared/
│   │   │   ├── components/
│   │   │   │   ├── button/
│   │   │   │   │   └── button.component.ts
│   │   │   │   └── card/
│   │   │   │       └── card.component.ts
│   │   │   ├── directives/
│   │   │   └── pipes/
│   │   ├── features/
│   │   │   ├── dashboard/
│   │   │   │   ├── components/stat-card.component.ts
│   │   │   │   ├── models/stat.model.ts
│   │   │   │   ├── pages/dashboard-page.component.ts
│   │   │   │   └── dashboard.routes.ts
│   │   │   └── tasks/
│   │   │       ├── components/
│   │   │       │   ├── task-filter.component.ts
│   │   │       │   ├── task-form.component.ts
│   │   │       │   └── task-item.component.ts
│   │   │       ├── models/task.model.ts
│   │   │       ├── pages/tasks-page.component.ts
│   │   │       ├── services/tasks.store.ts  # Signal store
│   │   │       └── tasks.routes.ts
│   │   ├── app.component.ts
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css                           # Design tokens + global reset
├── docker/
│   ├── Dockerfile                           # Multi-stage build
│   └── nginx.conf                           # SPA-aware nginx config
└── README.md
```

---

## Running Locally

**Prerequisites:** Node.js 20+, Angular CLI 18

```bash
# Install dependencies
npm install

# Start dev server
npm start
# → http://localhost:4200
```

---

## Running via Docker

```bash
# Build the image (from project root)
docker build -f docker/Dockerfile -t signal-board .

# Run the container
docker run -p 8080:80 signal-board
# → http://localhost:8080
```

The Dockerfile uses a **multi-stage build**:
1. `builder` stage — installs deps, runs `ng build --configuration production`
2. `runner` stage — copies only the compiled `/browser` output into an `nginx:alpine` image

The final image has no Node.js, no source code, and no dev dependencies — only the compiled static files and nginx.

---

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | Angular 18 |
| Language | TypeScript 5 (strict) |
| State | Angular Signals |
| Styling | Vanilla CSS + Design Tokens |
| Build | Angular CLI / esbuild |
| Server | nginx:alpine |
| Container | Docker multi-stage |
