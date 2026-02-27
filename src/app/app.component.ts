import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-layout">
      <nav class="sidebar" aria-label="Main navigation">
        <div class="sidebar__brand">
          <span class="sidebar__logo" aria-hidden="true">◈</span>
          <span class="sidebar__name">SignalBoard</span>
        </div>

        <ul class="sidebar__nav" role="list">
          <li>
            <a
              class="sidebar__link"
              routerLink="/dashboard"
              routerLinkActive="sidebar__link--active"
            >
              <span aria-hidden="true">◫</span> Dashboard
            </a>
          </li>
          <li>
            <a
              class="sidebar__link"
              routerLink="/tasks"
              routerLinkActive="sidebar__link--active"
            >
              <span aria-hidden="true">☑</span> Tasks
            </a>
          </li>
        </ul>
      </nav>

      <main class="main-content">
        <router-outlet />
      </main>
    </div>
  `,
  styles: `
    .app-layout {
      display: flex;
      min-height: 100vh;
    }

    .sidebar {
      width: 220px;
      flex-shrink: 0;
      background: var(--color-surface-raised);
      border-right: 1px solid var(--color-border);
      display: flex;
      flex-direction: column;
      padding: 1.5rem 0;
    }

    .sidebar__brand {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0 1.25rem 1.5rem;
      border-bottom: 1px solid var(--color-border);
      margin-bottom: 1rem;
    }

    .sidebar__logo {
      font-size: 1.25rem;
      color: var(--color-accent);
    }

    .sidebar__name {
      font-size: 1rem;
      font-weight: 700;
      color: var(--color-text-primary);
      letter-spacing: -0.01em;
    }

    .sidebar__nav {
      list-style: none;
      margin: 0;
      padding: 0 0.75rem;
      display: flex;
      flex-direction: column;
      gap: 0.125rem;
    }

    .sidebar__link {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 0.75rem;
      border-radius: var(--radius-sm);
      color: var(--color-text-secondary);
      text-decoration: none;
      font-size: 0.9375rem;
      transition: background 0.15s, color 0.15s;
    }

    .sidebar__link:hover {
      background: var(--color-hover);
      color: var(--color-text-primary);
    }

    .sidebar__link--active {
      background: var(--color-accent-light);
      color: var(--color-accent);
      font-weight: 500;
    }

    .main-content {
      flex: 1;
      padding: 2rem;
      overflow-y: auto;
    }

    @media (max-width: 640px) {
      .app-layout {
        flex-direction: column;
      }

      .sidebar {
        width: 100%;
        padding: 1rem 0;
        flex-direction: row;
        align-items: center;
        border-right: none;
        border-bottom: 1px solid var(--color-border);
      }

      .sidebar__brand {
        padding: 0 1rem;
        border-bottom: none;
        margin-bottom: 0;
      }

      .sidebar__nav {
        flex-direction: row;
        padding: 0 0.5rem;
      }
    }
  `,
})
export class AppComponent {}
