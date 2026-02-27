import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from '@shared/components/button/button.component';
import { TasksStore } from '@features/tasks/services/tasks.store';
import { StatCardComponent } from '../components/stat-card.component';
import type { DashboardStat } from '../models/stat.model';

@Component({
  selector: 'sb-dashboard-page',
  standalone: true,
  imports: [StatCardComponent, ButtonComponent, RouterLink],
  template: `
    <section class="dashboard">
      <header class="dashboard__header">
        <div>
          <h1 class="dashboard__title">Dashboard</h1>
          <p class="dashboard__subtitle">Here's what's on your plate today.</p>
        </div>
        <sb-button routerLink="/tasks">Go to tasks</sb-button>
      </header>

      <div class="dashboard__stats">
        @for (stat of stats(); track stat.label) {
          <sb-stat-card [stat]="stat" />
        }
      </div>

      @if (recentTasks().length > 0) {
        <div class="dashboard__recent">
          <h2 class="dashboard__section-title">Recent tasks</h2>
          <ul class="dashboard__recent-list">
            @for (task of recentTasks(); track task.id) {
              <li class="dashboard__recent-item" [class.done]="task.status === 'done'">
                <span class="dashboard__recent-status">
                  @switch (task.status) {
                    @case ('done') { ✓ }
                    @default { ○ }
                  }
                </span>
                {{ task.title }}
              </li>
            }
          </ul>
        </div>
      } @else {
        <div class="dashboard__empty">
          <p>No tasks yet. <a routerLink="/tasks">Create your first task →</a></p>
        </div>
      }
    </section>
  `,
  styles: `
    .dashboard__header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .dashboard__title {
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--color-text-primary);
      margin: 0 0 0.25rem;
    }

    .dashboard__subtitle {
      font-size: 0.9375rem;
      color: var(--color-text-muted);
      margin: 0;
    }

    .dashboard__stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .dashboard__section-title {
      font-size: 1rem;
      font-weight: 600;
      color: var(--color-text-secondary);
      margin: 0 0 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      font-size: 0.75rem;
    }

    .dashboard__recent-list {
      list-style: none;
      padding: 0;
      margin: 0;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .dashboard__recent-item {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.9375rem;
      color: var(--color-text-primary);
    }

    .dashboard__recent-item.done {
      text-decoration: line-through;
      opacity: 0.5;
    }

    .dashboard__recent-status {
      font-size: 0.75rem;
      color: var(--color-success);
      width: 1rem;
      text-align: center;
    }

    .dashboard__empty {
      padding: 2rem 0;
      color: var(--color-text-muted);
    }

    .dashboard__empty a {
      color: var(--color-accent);
    }
  `,
})
export class DashboardPageComponent {
  private readonly store = inject(TasksStore);

  protected readonly stats = computed<DashboardStat[]>(() => {
    const s = this.store.stats();
    return [
      { label: 'Total', value: s.total, description: 'tasks created' },
      { label: 'Active', value: s.active, description: 'still in progress' },
      { label: 'Done', value: s.done, description: 'completed tasks' },
    ];
  });

  protected readonly recentTasks = computed(() =>
    this.store.tasks().slice(0, 5)
  );
}
