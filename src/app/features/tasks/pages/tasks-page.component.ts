import { Component, inject } from '@angular/core';
import { CardComponent } from '@shared/components/card/card.component';
import { TaskFilterComponent } from '../components/task-filter.component';
import { TaskFormComponent } from '../components/task-form.component';
import { TaskItemComponent } from '../components/task-item.component';
import type { TaskFilter } from '../models/task.model';
import { TasksStore } from '../services/tasks.store';

@Component({
  selector: 'sb-tasks-page',
  standalone: true,
  imports: [CardComponent, TaskFormComponent, TaskFilterComponent, TaskItemComponent],
  template: `
    <section class="tasks-page">
      <header class="tasks-page__header">
        <h1 class="tasks-page__title">My Tasks</h1>
        <p class="tasks-page__subtitle">
          {{ store.stats().active }} active · {{ store.stats().done }} done
        </p>
      </header>

      <sb-card>
        <sb-task-form (taskAdded)="onTaskAdded($event)" />

        <sb-task-filter
          [active]="store.filter()"
          (filterChange)="onFilterChange($event)"
        />

        <ul class="tasks-page__list" aria-label="Task list">
          @for (task of store.filteredTasks(); track task.id) {
            <li>
              <sb-task-item
                  [task]="task"
                  (taskToggle)="store.toggleTask($event)"
                (remove)="store.removeTask($event)"
              />
            </li>
          } @empty {
            <li class="tasks-page__empty">
              @switch (store.filter()) {
                @case ('done') {
                  <p>No completed tasks yet. Keep going!</p>
                }
                @case ('active') {
                  <p>No active tasks. Add one above.</p>
                }
                @default {
                  <p>Your task list is empty. Start by adding a task.</p>
                }
              }
            </li>
          }
        </ul>

        @if (store.stats().done > 0) {
          <footer class="tasks-page__footer">
            <button class="tasks-page__clear" type="button" (click)="store.clearDone()">
              Clear {{ store.stats().done }} completed
            </button>
          </footer>
        }
      </sb-card>
    </section>
  `,
  styles: `
    .tasks-page {
      max-width: 640px;
      margin: 0 auto;
    }

    .tasks-page__header {
      margin-bottom: 1.5rem;
    }

    .tasks-page__title {
      font-size: 1.75rem;
      font-weight: 700;
      color: var(--color-text-primary);
      margin: 0 0 0.25rem;
    }

    .tasks-page__subtitle {
      font-size: 0.875rem;
      color: var(--color-text-muted);
      margin: 0;
    }

    .tasks-page__list {
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .tasks-page__empty {
      padding: 2rem 1rem;
      text-align: center;
      color: var(--color-text-muted);
      font-size: 0.9375rem;
    }

    .tasks-page__empty p {
      margin: 0;
    }

    .tasks-page__footer {
      padding: 0.75rem 1rem;
      border-top: 1px solid var(--color-border);
      text-align: right;
    }

    .tasks-page__clear {
      background: transparent;
      border: none;
      color: var(--color-text-muted);
      font-size: 0.8125rem;
      cursor: pointer;
      text-decoration: underline;
      transition: color 0.15s;
    }

    .tasks-page__clear:hover {
      color: var(--color-danger);
    }
  `,
})
export class TasksPageComponent {
  protected readonly store = inject(TasksStore);

  protected onTaskAdded(title: string): void {
    this.store.addTask(title);
  }

  protected onFilterChange(filter: TaskFilter): void {
    this.store.setFilter(filter);
  }
}
