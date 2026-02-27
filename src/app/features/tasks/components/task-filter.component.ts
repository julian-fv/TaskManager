import { Component, input, output } from '@angular/core';
import type { TaskFilter } from '../models/task.model';

const FILTERS: { label: string; value: TaskFilter }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Done', value: 'done' },
];

@Component({
  selector: 'sb-task-filter',
  standalone: true,
  template: `
    <div class="task-filter" role="group" aria-label="Filter tasks">
      @for (f of filters; track f.value) {
        <button
          class="task-filter__btn"
          type="button"
          [class.task-filter__btn--active]="active() === f.value"
          (click)="filterChange.emit(f.value)"
        >
          {{ f.label }}
        </button>
      }
    </div>
  `,
  styles: `
    .task-filter {
      display: flex;
      gap: 0.25rem;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid var(--color-border);
    }

    .task-filter__btn {
      padding: 0.25rem 0.75rem;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-pill);
      background: transparent;
      color: var(--color-text-secondary);
      font-size: 0.8125rem;
      cursor: pointer;
      transition: background 0.15s, color 0.15s, border-color 0.15s;
    }

    .task-filter__btn:hover {
      border-color: var(--color-accent);
      color: var(--color-accent);
    }

    .task-filter__btn--active {
      background: var(--color-accent);
      border-color: var(--color-accent);
      color: #fff;
    }
  `,
})
export class TaskFilterComponent {
  readonly active = input.required<TaskFilter>();
  readonly filterChange = output<TaskFilter>();

  protected readonly filters = FILTERS;
}
