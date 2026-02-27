import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'sb-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="not-found">
      <span class="not-found__code">404</span>
      <h1 class="not-found__title">Page not found</h1>
      <p class="not-found__message">The page you're looking for doesn't exist.</p>
      <a class="not-found__link" routerLink="/dashboard">← Back to dashboard</a>
    </div>
  `,
  styles: `
    .not-found {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 60vh;
      text-align: center;
      gap: 0.75rem;
    }

    .not-found__code {
      font-size: 6rem;
      font-weight: 800;
      color: var(--color-border);
      line-height: 1;
    }

    .not-found__title {
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--color-text-primary);
      margin: 0;
    }

    .not-found__message {
      color: var(--color-text-muted);
      margin: 0;
    }

    .not-found__link {
      margin-top: 0.5rem;
      color: var(--color-accent);
      font-size: 0.9375rem;
      text-decoration: none;
    }

    .not-found__link:hover {
      text-decoration: underline;
    }
  `,
})
export class NotFoundComponent {}
